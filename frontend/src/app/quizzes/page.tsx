'use client'

import Link from 'next/link'
import s from './page.module.scss'
import { useDeleteQuiz, useQuizzes } from '../../services/quizzes.queries'

export default function QuizzesPage() {
	const { data, isLoading, isError, error } = useQuizzes()
	const del = useDeleteQuiz()

	if (isLoading) return <div className={s.state}>Loading…</div>
	if (isError)
		return <div className={s.state}>Error: {(error as Error).message}</div>

	return (
		<div className={s.wrap}>
			<div className={s.head}>
				<h1 className={s.title}>Quizzes</h1>
				<Link href="/create" className={s.btnAccent}>
					Create
				</Link>
			</div>

			<ul className={s.grid}>
				{data?.map((q) => (
					<li key={q.id} className={s.card}>
						<Link href={`/quizzes/${q.id}`} className={s.link}>
							<div className={s.cardTitle}>{q.title}</div>
							<div className={s.muted}>
								{q.questionsCount} question(s)
							</div>
						</Link>
						<button
							className={s.delete}
							onClick={() => del.mutate(q.id)}
							aria-label={`Delete ${q.title}`}
						>
							✕
						</button>
					</li>
				))}
			</ul>
		</div>
	)
}
