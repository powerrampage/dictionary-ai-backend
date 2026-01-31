import { z } from 'zod';
import { WordResponseSchema } from '../schemas/word-response.schema';

export type WordResponseDto = z.infer<typeof WordResponseSchema>;
