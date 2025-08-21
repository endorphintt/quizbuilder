import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateOptionDto {
  @ApiProperty({ example: 'Number', description: 'Option text' })
  @IsString()
  text!: string;

  @ApiProperty({
    example: true,
    description: 'Whether this option is correct',
    required: false,
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  isCorrect?: boolean = false;
}
