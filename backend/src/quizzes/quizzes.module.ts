import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Quiz } from './models/quiz.model';
import { Question } from './models/question.model';
import { Option } from './models/option.model';
import { QuizController } from './quizzes.controller';
import { QuizService } from './quizzes.service';

@Module({
  imports: [SequelizeModule.forFeature([Quiz, Question, Option])],
  controllers: [QuizController],
  providers: [QuizService],
  exports: [QuizService],
})
export class QuizzesModule {}
