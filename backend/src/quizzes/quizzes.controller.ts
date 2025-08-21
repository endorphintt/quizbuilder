import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiNotFoundResponse,
  ApiBadRequestResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { QuizService } from './quizzes.service';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { Quiz } from './models/quiz.model';
import { Question } from './models/question.model';
import { Option } from './models/option.model';
import { QuizListItemDto } from './dto/quiz-list-item.dto';

@ApiTags('quizzes')
@Controller('quizzes')
export class QuizController {
  constructor(private readonly quizService: QuizService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new quiz' })
  @ApiCreatedResponse({
    description: 'Quiz created',
    type: Quiz,
  })
  @ApiBadRequestResponse({ description: 'Invalid payload' })
  async create(@Body() dto: CreateQuizDto): Promise<Quiz> {
    return this.quizService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all quizzes (title + number of questions)' })
  @ApiOkResponse({ type: [QuizListItemDto] })
  async findAll(): Promise<QuizListItemDto[]> {
    return this.quizService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get full quiz by id (with questions & options)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiNotFoundResponse({ description: 'Quiz not found' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Quiz> {
    return this.quizService.findOne(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a quiz by id' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ description: 'Quiz deleted' })
  @ApiNotFoundResponse({ description: 'Quiz not found' })
  async remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ success: true }> {
    await this.quizService.remove(id);
    return { success: true };
  }
}
