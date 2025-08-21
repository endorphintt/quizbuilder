import { ApiProperty } from '@nestjs/swagger';

export class QuizListItemDto {
  @ApiProperty({ example: 1 })
  id!: number;

  @ApiProperty({ example: 'JavaScript Basics' })
  title!: string;

  @ApiProperty({ example: 5, description: 'Number of questions in the quiz' })
  questionsCount!: number;
}
