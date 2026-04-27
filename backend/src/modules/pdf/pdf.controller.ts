// ── pdf.controller.ts ────────────────────────────────────────────────────────
import {
  Controller, Post, UploadedFile, UseInterceptors,
  Body, BadRequestException, Inject,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_CLIENT } from '../supabase/supabase.module';
import { PdfParserService } from './pdf-parser.service';

@Controller('pdf')
export class PdfController {
  constructor(
    private readonly parser: PdfParserService,
    @Inject(SUPABASE_CLIENT) private readonly supabase: SupabaseClient,
  ) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file', { storage: memoryStorage() }))
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Body('userId') userId: string,
  ) {
    if (!file) throw new BadRequestException('No file provided');
    if (file.mimetype !== 'application/pdf')
      throw new BadRequestException('Only PDF files are accepted');
    if (!userId) throw new BadRequestException('userId is required');

    // 1. Parse the PDF
    const parsed = await this.parser.parse(file.buffer);

    // 2. Store file in Supabase Storage
    const filePath = `${userId}/${Date.now()}_${file.originalname}`;
    const { error: storageError } = await this.supabase.storage
      .from('statements')
      .upload(filePath, file.buffer, { contentType: 'application/pdf' });
    if (storageError) throw new BadRequestException(storageError.message);

    const { data: { publicUrl } } = this.supabase.storage
      .from('statements')
      .getPublicUrl(filePath);

    // 3. Create statement record
    const { data: statement, error: stmtError } = await this.supabase
      .from('statements')
      .insert({
        user_id: userId,
        filename: file.originalname,
        period_start: parsed.periodStart,
        period_end: parsed.periodEnd,
        opening_balance: parsed.openingBalance,
        closing_balance: parsed.closingBalance,
        total_in: parsed.totalIn,
        total_out: parsed.totalOut,
        file_url: publicUrl,
      })
      .select()
      .single();
    if (stmtError) throw new BadRequestException(stmtError.message);

    // 4. Insert transactions in bulk
    const rows = parsed.transactions.map((tx) => ({
      statement_id: statement.id,
      user_id: userId,
      date: tx.date,
      type: tx.type,
      description: tx.description,
      isin: tx.isin ?? null,
      asset_name: tx.assetName ?? null,
      quantity: tx.quantity ?? null,
      amount: tx.amountIn
        ? tx.amountIn
        : tx.amountOut
        ? -tx.amountOut
        : 0,
      balance_after: tx.balanceAfter ?? null,
    }));

    if (rows.length > 0) {
      const { error: txError } = await this.supabase
        .from('transactions')
        .insert(rows);
      if (txError) throw new BadRequestException(txError.message);
    }

    // 5. Update holdings
    await this.updateHoldings(userId, parsed.transactions);

    return {
      statementId: statement.id,
      period: `${parsed.periodStart} → ${parsed.periodEnd}`,
      transactionsImported: rows.length,
      closingBalance: parsed.closingBalance,
    };
  }

  private async updateHoldings(
    userId: string,
    transactions: import('./pdf-parser.service').ParsedTransaction[],
  ) {
    for (const tx of transactions) {
      if (!tx.isin || !tx.quantity) continue;
      if (tx.type !== 'buy' && tx.type !== 'sell') continue;

      const { data: existing } = await this.supabase
        .from('holdings')
        .select()
        .eq('user_id', userId)
        .eq('isin', tx.isin)
        .single();

      const delta = tx.type === 'buy' ? tx.quantity : -(tx.quantity);
      const cost = tx.amountOut ?? tx.amountIn ?? 0;

      if (existing) {
        const newQty = (existing.quantity ?? 0) + delta;
        const newInvested =
          tx.type === 'buy'
            ? (existing.total_invested ?? 0) + cost
            : (existing.total_invested ?? 0) - cost;

        await this.supabase
          .from('holdings')
          .update({
            quantity: Math.max(0, newQty),
            total_invested: Math.max(0, newInvested),
            avg_cost: newQty > 0 ? newInvested / newQty : 0,
            last_updated: new Date().toISOString(),
          })
          .eq('id', existing.id);
      } else if (tx.type === 'buy') {
        await this.supabase.from('holdings').insert({
          user_id: userId,
          isin: tx.isin,
          asset_name: tx.assetName ?? tx.isin,
          quantity: tx.quantity,
          total_invested: cost,
          avg_cost: cost / tx.quantity,
        });
      }
    }
  }
}
