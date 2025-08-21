import { http } from '../lib/http'
import type { CreateQuizDto, Quiz, QuizListItem } from '../types/quiz'

export const quizzesApi = {
	async createQuiz(payload: CreateQuizDto): Promise<Quiz> {
		return http.post('quizzes', { json: payload }).json<Quiz>()
	},

	async getQuizzes(): Promise<QuizListItem[]> {
		return http.get('quizzes').json<QuizListItem[]>()
	},

	async getQuiz(id: number | string): Promise<Quiz> {
		return http.get(`quizzes/${id}`).json<Quiz>()
	},

	async deleteQuiz(id: number | string): Promise<{ success: true }> {
		return http.delete(`quizzes/${id}`).json<{ success: true }>()
	},
}
