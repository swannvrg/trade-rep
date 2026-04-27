"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pdf_parser_service_1 = require("./src/modules/pdf/pdf-parser.service");
const text = `TRADE REPUBLIC BANK GMBH, BRANCH FRANCE  75 BOULEVARD HAUSSMANN75008 PARIS
DATE
01 févr. 2025 - 11 avr. 2026
IBAN
FR7631233123450072695571156
...
SYNTHÈSE DU RELEVÉ DE COMPTE
PRODUITSOLDE DÉBUT DE PÉRIODEENTRÉE D'ARGENTSORTIE D'ARGENTSOLDE FIN DE PÉRIODE
Compte courant0,00 €13444,27 €11748,00 €1696,27 €
TRANSACTIONS
DATETYPEDESCRIPTION
ENTRÉE D'ARGENT SORTIE D'ARGENT SOLDE
06 févr.
2025
VirementIncoming transfer from MR BASTE--VERGEZ SWANN1000,00 €1000,00 €`;
const service = new pdf_parser_service_1.PdfParserService();
const result = service.extractStatement(text);
console.log(JSON.stringify(result, null, 2));
//# sourceMappingURL=test-pdf.js.map