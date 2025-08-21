'use client'

import s from './page.module.scss'
import { useParams } from 'next/navigation'
import { useQuiz } from '../../../services/quizzes.queries'

export default function QuizDetailPage() {
	const params = useParams<{ id: string }>()
	const id = Number(params.id)
	const { data, isLoading, isError, error } = useQuiz(id)

	if (isLoading) return <div className={s.state}>Loading…</div>
	if (isError)
		return <div className={s.state}>Error: {(error as Error).message}</div>
	if (!data) return <div className={s.state}>Not found</div>

	return (
		<div className={s.wrap}>
			<div className={s.headerRow}>
				<h1 className={s.title}>{data.title}</h1>
				<a href="/quizzes" className={s.back}>
					← Back
				</a>
			</div>

			<ol className={s.list}>
				{data.questions.map((q, i) => (
					<li key={q.id} className={s.item}>
						<div className={s.qhead}>
							<span className={s.qindex}>{i + 1}.</span>
							<span className={s.qtext}>{q.text}</span>
							<span className={s.badge}>{q.type}</span>
						</div>

						{q.type === 'boolean' && (
							<div className={s.inline}>True / False</div>
						)}
						{q.type === 'input' && (
							<div className={s.inline}>Answer: ________</div>
						)}
						{q.type === 'checkbox' && (
							<ul className={s.options}>
								{q.options?.map((o) => (
									<li key={o.id} className={s.option}>
										{o.text}
									</li>
								))}
							</ul>
						)}
					</li>
				))}
			</ol>
		</div>
	)
}
