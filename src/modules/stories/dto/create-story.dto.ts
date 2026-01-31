import { z } from 'zod';
import {
  CreateStoryBodySchema,
  CreateStoryResponseSchema,
} from '../schemas/create-story.schema';

export type CreateStoryBodyDto = z.infer<typeof CreateStoryBodySchema>;
export type CreateStoryResponseDto = z.infer<typeof CreateStoryResponseSchema>;
