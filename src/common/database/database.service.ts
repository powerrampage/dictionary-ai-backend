import { BadRequestException, Injectable } from '@nestjs/common';
import { SupabaseProvider } from './supabase.provider';

@Injectable()
export class DatabaseService {
  constructor(private readonly supabase: SupabaseProvider) {}

  async findEntryResponse(word: string) {
    const { data, error } = await this.supabase.client
      .from('entries')
      .select('response')
      .eq('word', word);

    if (error) {
      throw new BadRequestException(
        'Failed to fetch entry response from database',
      );
    }

    return data[0]?.response;
  }

  async createEntry(word: string, response: string) {
    const { error } = await this.supabase.client
      .from('entries')
      .insert({ word, response });

    if (error) {
      throw new BadRequestException('Failed to create entry in database');
    }
  }

  async updateEntrySavedStatus(word: string, isSaved: boolean) {
    const { error } = await this.supabase.client
      .from('entries')
      .update({ isSaved })
      .eq('word', word);

    if (error) {
      throw new BadRequestException(
        'Failed to update isSaved status in database',
      );
    }
  }
}
