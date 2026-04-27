import { Module } from '@nestjs/common';
import { PdfController } from './pdf.controller';
import { PdfParserService } from './pdf-parser.service';

@Module({
  controllers: [PdfController],
  providers: [PdfParserService],
  exports: [PdfParserService],
})
export class PdfModule {}
