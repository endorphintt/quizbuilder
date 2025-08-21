import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
  IsArray,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateOptionDto } from './create-option.dto';

export enum QuestionTypeEnum {
  BOOLEAN = 'boolean',
  INPUT = 'input',
  CHECKBOX = 'checkbox',
}

export class CreateQuestionDto {
  @ApiProperty({
    example: 'boolean',
    enum: QuestionTypeEnum,
    description: 'Question type',
  })
  @IsEnum(QuestionTypeEnum)
  type!: QuestionTypeEnum;

  @ApiProperty({
    example: 'Is JS single-threaded?',
    description: 'Question text',
  })
  @IsString()
  text!: string;

  @ApiPropertyOptional({
    example: 0,
    description: 'Order of the question in the quiz',
    default: 0,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number = 0;

  @ApiPropertyOptional({
    example: 'Paris',
    description: 'Correct answer for input type',
  })
  @IsOptional()
  @IsString()
  correctText?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Correct answer for boolean type',
  })
  @IsOptional()
  @IsBoolean()
  answerBoolean?: boolean;

  @ApiPropertyOptional({
    type: [CreateOptionDto],
    description:
      'Options for checkbox (multiple correct) or optional choices for other types',
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOptionDto)
  options?: CreateOptionDto[];
}
