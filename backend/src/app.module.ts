import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { QuizzesModule } from './quizzes/quizzes.module';
import { Quiz } from './quizzes/models/quiz.model';
import { Question } from './quizzes/models/question.model';
import { Option } from './quizzes/models/option.model';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || '1234',
      database: process.env.DB_NAME || 'quizbuilder',
      models: [Quiz, Question, Option],
      autoLoadModels: true,
      synchronize: true,
    }),
    QuizzesModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
