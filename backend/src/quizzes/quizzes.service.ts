import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { Quiz } from './models/quiz.model';
import { Question } from './models/question.model';
import { Option } from './models/option.model';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { CreateQuestionDto, QuestionTypeEnum } from './dto/create-question.dto';

@Injectable()
export class QuizService {
  constructor(
    @InjectModel(Quiz) private readonly quizModel: typeof Quiz,
    @InjectModel(Question) private readonly questionModel: typeof Question,
    @InjectModel(Option) private readonly optionModel: typeof Option,
    private readonly sequelize: Sequelize,
  ) {}

  async create(dto: CreateQuizDto): Promise<Quiz> {
    dto.questions.forEach((q, idx) => this.validateQuestion(q, idx));

    return this.sequelize.transaction(async (t) => {
      const quiz = await this.quizModel.create(
        { title: dto.title },
        { transaction: t },
      );
      for (const q of dto.questions) {
        const createdQ = await this.questionModel.create(
          {
            quizId: quiz.id,
            type: q.type,
            text: q.text,
            order: q.order ?? 0,
            correctText: q.correctText,
            answerBoolean: q.answerBoolean,
          },
          { transaction: t },
        );

        if (q.options?.length) {
          const rows = q.options.map((o) => ({
            questionId: createdQ.id,
            text: o.text,
            isCorrect: o.isCorrect ?? false,
          }));
          await this.optionModel.bulkCreate(rows, { transaction: t });
        }
      }

      return this.quizModel.findByPk(quiz.id, {
        include: [{ model: Question, include: [Option] }],
        transaction: t,
      }) as Promise<Quiz>;
    });
  }

  private validateQuestion(q: CreateQuestionDto, idx: number) {
    const label = `questions[${idx}]`;
    if (q.type === QuestionTypeEnum.INPUT) {
      if (q.correctText == null || q.correctText === '') {
        throw new BadRequestException(
          `${label}: "correctText" is required for input questions`,
        );
      }
    }
    if (q.type === QuestionTypeEnum.BOOLEAN) {
      if (typeof q.answerBoolean !== 'boolean') {
        throw new BadRequestException(
          `${label}: "answerBoolean" (true/false) is required for boolean questions`,
        );
      }
    }
    if (q.type === QuestionTypeEnum.CHECKBOX) {
      if (!q.options || q.options.length < 2) {
        throw new BadRequestException(
          `${label}: at least two options are required for checkbox questions`,
        );
      }
      const hasCorrect = q.options.some((o) => !!o.isCorrect);
      if (!hasCorrect) {
        throw new BadRequestException(
          `${label}: at least one option must be marked as correct`,
        );
      }
    }
  }

  async findAll(): Promise<
    { id: number; title: string; questionsCount: number }[]
  > {
    const quizzes = await this.quizModel.findAll({
      include: [{ model: Question, attributes: ['id'] }],
      order: [['id', 'ASC']],
    });

    return quizzes.map((q) => ({
      id: q.id,
      title: q.title,
      questionsCount: q.questions ? q.questions.length : 0,
    }));
  }

  async findOne(id: number): Promise<Quiz> {
    const quiz = await this.quizModel.findByPk(id, {
      include: [
        {
          model: Question,
          include: [Option],
          separate: true,
          order: [['order', 'ASC']],
        },
      ],
    });
    if (!quiz) throw new NotFoundException(`Quiz ${id} not found`);
    return quiz;
  }

  async remove(id: number): Promise<void> {
    const deleted = await this.quizModel.destroy({ where: { id } });
    if (!deleted) throw new NotFoundException(`Quiz ${id} not found`);
  }
}
