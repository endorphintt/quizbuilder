import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { quizzesApi } from './quizzes'
import type { CreateQuizDto, Quiz, QuizListItem } from '../types/quiz'

export const qk = {
	quizzes: ['quizzes'] as const,
	quiz: (id: number | string) => ['quizzes', id] as const,
}

export function useQuizzes() {
	return useQuery<QuizListItem[]>({
		queryKey: qk.quizzes,
		queryFn: () => quizzesApi.getQuizzes(),
	})
}

export function useQuiz(id?: number | string) {
	return useQuery<Quiz>({
		queryKey: id ? qk.quiz(id) : ['quizzes', 'no-id'],
		queryFn: () => quizzesApi.getQuiz(id as number),
		enabled: !!id,
	})
}

export function useCreateQuiz() {
	const qc = useQueryClient()
	return useMutation({
		mutationFn: (payload: CreateQuizDto) => quizzesApi.createQuiz(payload),
		onSuccess: (created) => {
			qc.invalidateQueries({ queryKey: qk.quizzes })
			qc.setQueryData(qk.quiz(created.id), created)
		},
	})
}

export function useDeleteQuiz() {
	const qc = useQueryClient()
	return useMutation({
		mutationFn: (id: number) => quizzesApi.deleteQuiz(id),
		onMutate: async (id) => {
			await qc.cancelQueries({ queryKey: qk.quizzes })
			const prev = qc.getQueryData<QuizListItem[]>(qk.quizzes)

			if (prev) {
				qc.setQueryData<QuizListItem[]>(
					qk.quizzes,
					prev.filter((q) => q.id !== id),
				)
			}
			return { prev }
		},
		onError: (_err, _id, ctx) => {
			if (ctx?.prev) {
				qc.setQueryData(qk.quizzes, ctx.prev)
			}
		},
		onSettled: (_data, _err, id) => {
			qc.invalidateQueries({ queryKey: qk.quizzes })
			qc.removeQueries({ queryKey: qk.quiz(id!) })
		},
	})
}
