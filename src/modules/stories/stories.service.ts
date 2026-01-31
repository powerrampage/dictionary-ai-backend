import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateStoryBodyDto } from './dto/create-story.dto';
import { StoriesAIProvider } from './providers/stories-ai.provider';
import { DatabaseService } from 'src/common/database/database.service';

@Injectable()
export class StoriesService {
  constructor(
    private readonly aiProvider: StoriesAIProvider,
    private readonly database: DatabaseService,
  ) {}

  async generateStory(body: CreateStoryBodyDto) {
    if (body.words.length === 0) {
      throw new BadRequestException('Words are required');
    }

    const story = await this.aiProvider.generate(body);

    return {
      story,
      level: body.level,
      length: body.length,
      words: body.words,
    };
  }

  async getStory(id: string) {
    console.log(await this.database.findEntryResponse(id));

    return 'helo';
  }
}
