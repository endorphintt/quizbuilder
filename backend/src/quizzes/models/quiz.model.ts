import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { ApiProperty } from '@nestjs/swagger';
import { CreationOptional } from 'sequelize';
import { Question } from './question.model';

export interface QuizAttributes {
  id: number;
  title: string;
}

export interface QuizCreationAttributes extends Omit<QuizAttributes, 'id'> {}

@Table({ tableName: 'quizzes' })
export class Quiz extends Model<QuizAttributes, QuizCreationAttributes> {
  @ApiProperty({ example: 1, description: 'Quiz ID' })
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
  declare id: CreationOptional<number>;

  @ApiProperty({ example: 'JavaScript Basics', description: 'Quiz title' })
  @Column({ type: DataType.STRING, allowNull: false })
  declare title: string;

  @HasMany(() => Question, { onDelete: 'CASCADE', hooks: true })
  declare questions?: Question[];
}
