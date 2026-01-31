import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { StoriesModule } from './modules/stories/stories.module';
import { DictionaryModule } from './modules/dictionary/dictionary.module';
import { DatabaseModule } from './common/database/database.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    DictionaryModule,
    StoriesModule,
    DatabaseModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
