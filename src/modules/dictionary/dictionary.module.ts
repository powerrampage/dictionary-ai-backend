import { Module } from '@nestjs/common';
import { DictionaryController } from './dictionary.controller';
import { DictionaryService } from './dictionary.service';
import { DictionaryAIProvider } from './providers/dictionary-ai.provider';

@Module({
  imports: [],
  controllers: [DictionaryController],
  providers: [DictionaryService, DictionaryAIProvider],
})
export class DictionaryModule {}
