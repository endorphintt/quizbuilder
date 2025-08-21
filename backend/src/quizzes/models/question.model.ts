import {
  Table,
  Column,
  DataType,
  Model,
  ForeignKey,
  BelongsTo,
  HasMany,
} from 'sequelize-typescript';
import { ApiProperty } from '@nestjs/swagger';
import { CreationOptional } from 'sequelize';
import { Quiz } from './quiz.model';
import { Option } from './option.model';

export type QuestionType = 'boolean' | 'input' | 'checkbox';

export interface QuestionAttributes {
  id: number;
  quizId: number;
  type: QuestionType;
  text: string;
  order: number;
  correctText?: string;
  answerBoolean?: boolean;
}

export interface QuestionCreationAttributes
  extends Omit<QuestionAttributes, 'id'> {}

@Table({ tableName: 'questions' })
export class Question extends Model<
  QuestionAttributes,
  QuestionCreationAttributes
> {
  @ApiProperty({ example: 1, description: 'Question ID' })
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
  declare id: CreationOptional<number>;

  @ApiProperty({ example: 1, description: 'Quiz ID this question belongs to' })
  @ForeignKey(() => Quiz)
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare quizId: number;

  @BelongsTo(() => Quiz)
  declare quiz?: Quiz;

  @ApiProperty({ example: 'boolean', description: 'Question type' })
  @Column({
    type: DataType.ENUM('boolean', 'input', 'checkbox'),
    allowNull: false,
  })
  declare type: QuestionType;

  @ApiProperty({
    example: 'Is JS single-threaded?',
    description: 'Question text',
  })
  @Column({ type: DataType.STRING, allowNull: false })
  declare text: string;

  @ApiProperty({ example: 0, description: 'Order of the question in the quiz' })
  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 0 })
  declare order: number;

  @ApiProperty({
    example: 'Paris',
    description: 'Correct answer for input type',
  })
  @Column({ type: DataType.STRING, allowNull: true })
  declare correctText?: string;

  @ApiProperty({
    example: true,
    description: 'Correct answer for boolean type',
  })
  @Column({ type: DataType.BOOLEAN, allowNull: true })
  declare answerBoolean?: boolean;

  @HasMany(() => Option, { onDelete: 'CASCADE', hooks: true })
  declare options?: Option[];
}
