export type QuestionType = 'boolean' | 'input' | 'checkbox'

export interface Option {
	id: number
	questionId: number
	text: string
	isCorrect: boolean
	createdAt?: string
	updatedAt?: string
}

export interface Question {
	id: number
	quizId: number
	type: QuestionType
	text: string
	order: number
	correctText?: string | null
	answerBoolean?: boolean | null
	options: Option[]
	createdAt?: string
	updatedAt?: string
}

export interface Quiz {
	id: number
	title: string
	questions: Question[]
	createdAt?: string
	updatedAt?: string
}

export interface QuizListItem {
	id: number
	title: string
	questionsCount: number
}

export interface CreateOptionDto {
	text: string
	isCorrect?: boolean
}

export interface CreateQuestionDto {
	type: QuestionType
	text: string
	order?: number
	correctText?: string
	answerBoolean?: boolean
	options?: CreateOptionDto[]
}
export interface CreateQuizDto {
	title: string
	questions: CreateQuestionDto[]
}
