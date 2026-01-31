import { PipeTransform, BadRequestException } from '@nestjs/common';
import { ZodError, ZodSchema } from 'zod';

export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodSchema) {}

  transform(value: unknown) {
    try {
      const parsedValue = this.schema.parse(value);
      return parsedValue;
    } catch (errors: unknown) {
      if (errors instanceof ZodError) {
        throw new BadRequestException(errors.message);
      }
      throw new BadRequestException('Validation failed');
    }
  }
}
