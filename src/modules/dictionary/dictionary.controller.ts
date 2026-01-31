import { Controller, Get, Query } from '@nestjs/common';
import { DictionaryService } from './dictionary.service';
import { GetWordDto } from './dto/get-word.dto';

@Controller('words')
export class DictionaryController {
  constructor(private readonly service: DictionaryService) {}

  @Get()
  async getWord(@Query() query: GetWordDto) {
    return this.service.getWordDefinition(query);
  }
}
