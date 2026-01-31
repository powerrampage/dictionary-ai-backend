import { Module } from '@nestjs/common';
import { StoriesController } from './stories.controller';
import { StoriesService } from './stories.service';
import { StoriesAIProvider } from './providers/stories-ai.provider';

@Module({
  imports: [],
  controllers: [StoriesController],
  providers: [StoriesService, StoriesAIProvider],
})
export class StoriesModule {}
