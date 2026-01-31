import { Injectable } from '@nestjs/common';
import { Output, generateText } from 'ai';
import { AIConfig } from 'src/config/ai.config';
import { CreateStoryBodyDto } from '../dto/create-story.dto';
import { CreateStoryResponseSchema } from '../schemas/create-story.schema';

@Injectable()
export class StoriesAIProvider {
  async generate(dto: CreateStoryBodyDto) {
    const result = await generateText({
      model: AIConfig.model,
      prompt: this.#createPrompt(dto),
      output: Output.object({
        schema: CreateStoryResponseSchema,
      }),
    });

    return result.text;
  }

  #createPrompt(dto: CreateStoryBodyDto): string {
    return `
      Create a story about the following words: ${dto.words.join(', ')}
      The story should be ${dto.length} and should be suitable for ${dto.level} level readers.
    `;
  }
}
