import {
  Table,
  Column,
  DataType,
  Model,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { ApiProperty } from '@nestjs/swagger';
import { CreationOptional } from 'sequelize';
import { Question } from './question.model';

export interface OptionAttributes {
  id: number;
  questionId: number;
  text: string;
  isCorrect: boolean;
}

export interface OptionCreationAttributes
  extends Omit<OptionAttributes, 'id'> {}

@Table({ tableName: 'options' })
export class Option extends Model<OptionAttributes, OptionCreationAttributes> {
  @ApiProperty({ example: 1, description: 'Option ID' })
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
  declare id: CreationOptional<number>;

  @ApiProperty({
    example: 2,
    description: 'ID of the question this option belongs to',
  })
  @ForeignKey(() => Question)
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare questionId: number;

  @BelongsTo(() => Question)
  declare question?: Question;

  @ApiProperty({ example: 'Number', description: 'Option text' })
  @Column({ type: DataType.STRING, allowNull: false })
  declare text: string;

  @ApiProperty({ example: true, description: 'Whether this option is correct' })
  @Column({ type: DataType.BOOLEAN, allowNull: false, defaultValue: false })
  declare isCorrect: boolean;
}
