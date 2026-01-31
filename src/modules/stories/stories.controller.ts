import { Controller, Post, Body, Get, UsePipes, Param } from '@nestjs/common';
import { StoriesService } from './stories.service';
import type { CreateStoryBodyDto } from './dto/create-story.dto';
import { ZodValidationPipe } from 'src/common/pipes/zod-validator.pipe';
import { CreateStoryBodySchema } from './schemas/create-story.schema';

@Controller('stories')
export class StoriesController {
  constructor(private readonly service: StoriesService) {}

  @Post()
  @UsePipes(new ZodValidationPipe(CreateStoryBodySchema))
  createStory(@Body() body: CreateStoryBodyDto) {
    return this.service.generateStory(body);
  }

  @Get(':id')
  getStory(@Param('id') id: string) {
    return this.service.getStory(id);
  }

  // @Get()
  // getStories() {
  //   return this.service.getStories();
  // }
}
