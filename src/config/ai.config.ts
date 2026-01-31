import { LanguageModel } from 'ai';

export abstract class AIConfig {
  static model: LanguageModel = 'google/gemini-2.0-flash';
}
