import { z } from 'zod';

export const LevelSchema = z.enum(['beginner', 'intermediate', 'advanced']);
export const LengthSchema = z.enum(['short', 'medium', 'long']);

export const CreateStoryBodySchema = z.object({
  words: z.array(z.string()),
  level: LevelSchema,
  length: LengthSchema,
});

export const CreateStoryResponseSchema = z.string().meta({
  description: 'The story text',
});
