import { Injectable } from '@nestjs/common';
import { Output, generateText } from 'ai';
import { WordResponseSchema } from '../schemas/word-response.schema';
import { AIConfig } from 'src/config/ai.config';

@Injectable()
export class DictionaryAIProvider {
  async lookupWord(word: string) {
    const result = await generateText({
      model: AIConfig.model,
      prompt: this.#createPrompt(word),
      output: Output.object({
        schema: WordResponseSchema,
      }),
    });

    return result.text;
  }

  #createPrompt(word: string): string {
    return `
      Create a full dictionary entry for the word: "${word}"
      Include:
      - IPA pronunciation
      - Part of speech breakdown
      - Clear definitions
      - Real-world usage examples
      - Synonyms and common collocations
      - Uzbek (uz) and Russian (ru) translations for each meaning
    `;
  }
}
