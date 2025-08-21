import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  ValidateNested,
  IsArray,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateQuestionDto } from './create-question.dto';

export class CreateQuizDto {
  @ApiProperty({ example: 'JavaScript Basics', description: 'Quiz title' })
  @IsString()
  title!: string;

  @ApiProperty({
    type: [CreateQuestionDto],
    description: 'Questions list',
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateQuestionDto)
  questions!: CreateQuestionDto[];
}
