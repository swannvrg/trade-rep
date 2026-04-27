import { Injectable, BadRequestException } from "@nestjs/common";
import pdfParse = require("pdf-parse");
import Groq from "groq-sdk";
import { ConfigService } from "@nestjs/config";
import { filter } from "rxjs/internal/operators/filter";

export interface ParsedTransaction {
  date: string;
  type: TransactionType;
  description: string;
  isin?: string;
  assetName?: string;
  quantity?: number;
  amountIn?: number;
  amountOut?: number;
  balanceAfter?: number;
}

export type TransactionType =
  | "buy"
  | "sell"
  | "transfer_in"
  | "transfer_out"
  | "interest"
  | "dividend"
  | "referral"
  | "other";

export interface ParsedStatement {
  periodStart: string;
  periodEnd: string;
  openingBalance: number;
  closingBalance: number;
  totalIn: number;
  totalOut: number;
  transactions: ParsedTransaction[];
}

@Injectable()
export class PdfParserService {
  private readonly groq: Groq;

  constructor(private readonly config: ConfigService) {
    this.groq = new Groq({ apiKey: config.getOrThrow("GROQ_API_KEY") });
  }

  async parse(buffer: Buffer): Promise<ParsedStatement> {
    let data: pdfParse.Result;
    try {
      data = await pdfParse(buffer);
    } catch {
      throw new BadRequestException("Could not read PDF file");
    }

    const markdown = this.toCleanMarkdown(data.text);
    console.log("=== CLEAN MARKDOWN ===");
    console.log(markdown.slice(0, 800));
    console.log("=== END MARKDOWN ===");

    return this.parseWithGroq(markdown);
  }

  private toCleanMarkdown(raw: string): string {
    const lines = raw
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const output: string[] = [];

    const skipPatterns = [
      /^FR\d{20,}$/,
      /^TRBK/,
      /^[A-Z]{2}\d{2}[A-Z0-9]{4}\d{7}/,
      /^Rue |^Avenue |^Boulevard /i,
      /^\d{5}\s+\w+/,
      /R\.C\.S\./,
      /TVA DE/,
      /Siège social/,
      /Registre du commerce/,
      /Charlottenburg/,
      /Directeurs? Généraux?/,
      /Andreas|Gernot|Christian|Thomas/,
      /Généré le/,
      /Page\s+\d+\s+de\s+\d+/,
      /www\./,
      /c\/o Regus/,
      /PRODUIT|SOLDE DÉBUT|ENTRÉE D'ARGENT|SORTIE D'ARGENT/,
      /DATETYPEDESCRIPTION/,
      /^IBAN$/,
      /^BIC$/,
      /^DATE$/,
      /Trade Republic Bank GmbH/,
      /75 boulevard Haussmann/i,
      /900 796 855/,
      /Brunnenstrasse/,
      /HRB \d+/,
    ];

    const rawFlat = raw.replace(/\n/g, " ");
    let period = "";
    const periodMatch = rawFlat.match(
      /(\d{1,2}\s+[^\s,]+\.?\s+\d{4})\s*[-–]\s*(\d{1,2}\s+[^\s,]+\.?\s+\d{4})/,
    );
    if (periodMatch) period = `${periodMatch[1]} - ${periodMatch[2]}`;

    const summaryMatch = raw.match(
      /Compte courant\s*([\d\s]+,\d{2})\s*€\s*([\d\s]+,\d{2})\s*€\s*([\d\s]+,\d{2})\s*€\s*([\d\s]+,\d{2})\s*€/,
    );

    output.push("# Relevé Trade Republic");
    if (period) output.push(`Période: ${period}`);
    if (summaryMatch) {
      output.push(`Solde ouverture: ${summaryMatch[1].trim()}`);
      output.push(`Total entrées: ${summaryMatch[2].trim()}`);
      output.push(`Total sorties: ${summaryMatch[3].trim()}`);
      output.push(`Solde clôture: ${summaryMatch[4].trim()}`);
    }
    output.push("");
    output.push("## Transactions");

    let inTransactions = false;
    let txBuffer: string[] = [];

    const flushTx = () => {
      if (txBuffer.length > 0) {
        let line = txBuffer.join(" ").replace(/\s+/g, " ").trim();

        // Étape 1: fix tabulations (encoding PDF) "1\t90" → "1,90"
        line = line.replace(/(\d)\t(\d{2})/g, "$1,$2");

        // Étape 2: sépare mots collés
        line = line.replace(/(Virement)(Incoming|Outgoing)/g, "$1 $2");
        line = line.replace(/(Intérêts)(Your|Interest)/g, "$1 $2");
        line = line.replace(/(Parrainage)(Remboursement)/g, "$1 $2");
        line = line.replace(/(Rendement)(Cash)/g, "$1 $2");

        // Étape 3: insère | avant montant collé à une lettre "SWANN1000,00€" → "SWANN | 1000,00 €"
        line = line.replace(/([A-Za-zÀ-ÿ])(\d+,\d{2}\s*€)/g, "$1 | $2");

        

        // Étape 5: tag le dernier montant comme SOLDE
        const amountRe = /\d[\d\s]*,\d{2}\s*€/g;
        const allAmounts = [...line.matchAll(amountRe)];

        if (allAmounts.length >= 1) {
          const lastAmount = allAmounts[allAmounts.length - 1];
          const lastVal = lastAmount[0].replace(/\s*€/, "").replace(/\s/g, "");
          const lastIdx = line.lastIndexOf(lastAmount[0]);
          line = line.slice(0, lastIdx).trimEnd() + ` [SOLDE:${lastVal}€]`;
        }

        output.push(line);
        txBuffer = [];
      }
    };

    const dateStartRe =
      /^(\d{1,2})\s+(janv|févr|fév|mars|avr|mai|juin|juil|août|sept|oct|nov|déc)\.?/i;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line === "TRANSACTIONS") {
        inTransactions = true;
        continue;
      }
      if (!inTransactions) continue;
      if (line === "REMARQUES SUR LE RELEVÉ DE COMPTE") break;
      if (skipPatterns.some((p) => p.test(line))) continue;
      if (line.length < 3) continue;

      if (dateStartRe.test(line)) {
        flushTx();
        txBuffer.push(line);
      } else if (txBuffer.length > 0) {
        txBuffer.push(line);
      }
    }
    flushTx();

    return output.join("\n");
  }

  private async parseWithGroq(markdown: string): Promise<ParsedStatement> {
    const headerEnd = markdown.indexOf("## Transactions");
    const header = markdown.slice(0, headerEnd).trim();
    const txLines = markdown
      .slice(headerEnd + "## Transactions".length)
      .trim()
      .split("\n")
      .filter(Boolean)
      .filter((line) => line.includes("[SOLDE:") && !line.includes("APERÇU"));

    console.log(`Total transaction lines: ${txLines.length}`);
    console.log("=== ALL TX LINES ===");
    txLines.forEach((l, i) => console.log(`${i + 1}: ${l.slice(0, 120)}`));
    console.log("=== END TX LINES ===");

    const meta = this.parseHeaderFromMarkdown(header);
    const BATCH_SIZE = 25;
    const allTransactions: ParsedTransaction[] = [];

    for (let i = 0; i < txLines.length; i += BATCH_SIZE) {
      const batch = txLines.slice(i, i + BATCH_SIZE);
      const batchMd = `${header}\n\n## Transactions\n${batch.join("\n")}`;
      const result = await this.callGroq(batchMd);
      allTransactions.push(...(result.transactions ?? []));
      console.log(
        `✅ Batch ${Math.floor(i / BATCH_SIZE) + 1}: ${result.transactions?.length ?? 0} transactions`,
      );

      if (i + BATCH_SIZE < txLines.length) {
        await new Promise((r) => setTimeout(r, 1000));
      }
    }

    console.log(`✅ Total extracted: ${allTransactions.length} transactions`);
    return { ...meta, transactions: allTransactions };
  }

  private parseHeaderFromMarkdown(
    header: string,
  ): Omit<ParsedStatement, "transactions"> {
    const get = (label: string) => {
      const match = header.match(new RegExp(`${label}:\\s*([\\d,. ]+)`));
      return match
        ? parseFloat(match[1].replace(/\s/g, "").replace(",", "."))
        : 0;
    };

    const periodMatch = header.match(
      /Période:\s*(\d{1,2}\s+[^\s]+\.?\s+\d{4})\s*-\s*(\d{1,2}\s+[^\s]+\.?\s+\d{4})/,
    );

    return {
      periodStart: periodMatch
        ? this.parseFrenchDateMd(periodMatch[1])
        : "1970-01-01",
      periodEnd: periodMatch
        ? this.parseFrenchDateMd(periodMatch[2])
        : "1970-01-01",
      openingBalance: get("Solde ouverture"),
      closingBalance: get("Solde clôture"),
      totalIn: get("Total entrées"),
      totalOut: get("Total sorties"),
    };
  }

  private parseFrenchDateMd(str: string): string {
    const months: Record<string, string> = {
      janv: "01",
      févr: "02",
      fév: "02",
      mars: "03",
      avr: "04",
      mai: "05",
      juin: "06",
      juil: "07",
      août: "08",
      sept: "09",
      oct: "10",
      nov: "11",
      déc: "12",
    };
    const clean = str.replace(/\./g, "").trim();
    const parts = clean.split(/\s+/);
    if (parts.length < 3) return "1970-01-01";
    const month = months[parts[1].toLowerCase()];
    if (!month) return "1970-01-01";
    return `${parts[2]}-${month}-${parts[0].padStart(2, "0")}`;
  }

  private async callGroq(
    markdown: string,
    retries = 3,
  ): Promise<Partial<ParsedStatement>> {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        const prompt = `You are a financial data parser. Extract structured data from this Trade Republic bank statement.

Return ONLY a valid JSON object, no markdown, no explanation.

{
  "periodStart": "YYYY-MM-DD",
  "periodEnd": "YYYY-MM-DD",
  "openingBalance": 0.00,
  "closingBalance": 0.00,
  "totalIn": 0.00,
  "totalOut": 0.00,
  "transactions": [
    {
      "date": "YYYY-MM-DD",
      "type": "buy|sell|transfer_in|transfer_out|interest|dividend|referral|other",
      "description": "string",
      "isin": "string or null",
      "assetName": "string or null",
      "quantity": number or null,
      "amountIn": number or null,
      "amountOut": number or null,
      "balanceAfter": number or null
    }
  ]
}

Rules:
- French months: janv=01 févr=02 mars=03 avr=04 mai=05 juin=06 juil=07 août=08 sept=09 oct=10 nov=11 déc=12
- Amounts use French format: "1 234,56" → 1234.56 (space=thousands, comma=decimal)
- Amounts are separated from text by " | "
- The amount tagged [SOLDE:X€] is always balanceAfter — use that value for balanceAfter
- The amount just before [SOLDE:X€] is the transaction amount
- For "buy" and "transfer_out": transaction amount → amountOut, amountIn = null
- For "sell", "transfer_in", "interest", "dividend", "referral": transaction amount → amountIn, amountOut = null
- "quantity: N" means N units — the amount after " | " is the price paid
- ISIN codes look like: IE00BGV5VN51, FR0000121329, US23804L1035
- type "buy": "Buy trade" or "Exécution d'ordre" without "Sell"
- type "sell": "Sell trade"
- type "transfer_in": "Incoming transfer"
- type "transfer_out": "Outgoing transfer"
- type "interest": "Intérêts" or "Interest payment"
- type "dividend": "Cash Dividend" or "Rendement"
- type "referral": "Parrainage"
- CRITICAL: [SOLDE:X€] is ONLY balanceAfter, NEVER amountIn or amountOut
- The transaction amount is the value between " | " and " [SOLDE:"
- Example: "| 339,32 € [SOLDE:1359,40€]" → amountIn=339.32, balanceAfter=1359.40
- NEVER use the SOLDE value as amountIn or amountOut
- QUANTITY PARSING: In "quantity: X.YYYZZZ,WW €", the quantity is X.YYY and the amount is ZZZ,WW €. 
  The amount always ends with exactly 2 decimal digits after the comma (e.g. ,40 or ,95 or ,78).
  The quantity can have many decimal digits (e.g. 0.450326, 0.712757, 1.567067).
  To split: find the last occurrence of a number with exactly 2 decimals before the € sign — that is the amount.
  Everything before it after "quantity:" is the quantity number.
  Examples:
  - "quantity: 0.45032662,10 €" → quantity=0.450326, amount=62.10
  - "quantity: 1138,90 €" → quantity=1, amount=138.90  
  - "quantity: 2251,80 €" → quantity=2, amount=251.80
  - "quantity: 0.82033617 3,05 €" → quantity=0.820336, amount=173.05
  - "quantity: 4.0339,32 €" → quantity=4.0, amount=339.32
  
${markdown}`;

        const response = await this.groq.chat.completions.create({
          model: "llama-3.1-8b-instant",
          max_tokens: 4000,
          temperature: 0,
          messages: [{ role: "user", content: prompt }],
        });

        const content = response.choices[0]?.message?.content ?? "";
        const clean = content
          .replace(/^```json\s*/i, "")
          .replace(/^```\s*/i, "")
          .replace(/```\s*$/i, "")
          .trim();

        return JSON.parse(clean);
      } catch (err: any) {
        const is429 = err?.status === 429 || err?.message?.includes("429");

        if (is429 && attempt < retries) {
          // Extrait le wait time depuis le message d'erreur Groq
          const waitMatch = err?.message?.match(/try again in ([\d.]+)s/i);
          const waitMs = waitMatch
            ? Math.ceil(parseFloat(waitMatch[1]) * 1000) + 500
            : 15000;
          console.log(
            `⏳ Rate limit hit, waiting ${waitMs}ms before retry ${attempt + 1}/${retries}...`,
          );
          await new Promise((r) => setTimeout(r, waitMs));
        } else {
          console.error(
            `❌ Groq failed after ${attempt} attempts:`,
            err?.message?.slice(0, 100),
          );
          return { transactions: [] };
        }
      }
    }

    return { transactions: [] };
  }
}
