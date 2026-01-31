import { Injectable, NotFoundException } from '@nestjs/common';
import { GetWordDto } from './dto/get-word.dto';
import { DictionaryAIProvider } from './providers/dictionary-ai.provider';
import { DatabaseService } from 'src/common/database/database.service';

@Injectable()
export class DictionaryService {
  constructor(
    private readonly aiProvider: DictionaryAIProvider,
    private readonly database: DatabaseService,
  ) {}

  async getWordDefinition(query: GetWordDto) {
    const word = query.word.trim();

    const wordResponse = await this.database.findEntryResponse(word);
    if (wordResponse) return wordResponse;

    const result = await this.aiProvider.lookupWord(word);

    if (!result) throw new NotFoundException('Word not found');

    await this.database.createEntry(word, result);

    return result;
  }

  async saveWord(word: string) {
    const response = await this.database.updateEntrySavedStatus(word, true);
    console.log(response);

    return { message: 'Word saved successfully' };
  }
}
