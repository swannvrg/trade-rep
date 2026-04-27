"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pdf_parser_service_1 = require("./src/modules/pdf/pdf-parser.service");
const fs = require('fs');
const text = fs.readFileSync('raw.txt', 'utf8');
const parser = new pdf_parser_service_1.PdfParserService();
const stmt = parser['extractStatement'](text);
console.log(JSON.stringify(stmt.transactions, null, 2));
//# sourceMappingURL=test-extract.js.map