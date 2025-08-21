'use client'

import { useState } from 'react'
import s from './page.module.scss'
import { useCreateQuiz } from '../../services/quizzes.queries'
import type { CreateQuestionDto, CreateQuizDto } from '../../types/quiz'
import { useRouter } from 'next/navigation'

type Q = CreateQuestionDto & { id: string }

export default function CreateQuizPage() {
	const [title, setTitle] = useState('')
	const [questions, setQuestions] = useState<Q[]>([])
	const create = useCreateQuiz()
	const router = useRouter()

	const addQuestion = (type: Q['type']) => {
		const base: Q = {
			id: crypto.randomUUID(),
			type,
			text: '',
			order: questions.length,
		}
		if (type === 'boolean') base.answerBoolean = false
		if (type === 'input') base.correctText = ''
		if (type === 'checkbox') base.options = [{ text: '', isCorrect: false }]
		setQuestions((prev) => [...prev, base])
	}

	const removeQuestion = (id: string) =>
		setQuestions((prev) => prev.filter((q) => q.id !== id))

	const updateQuestion = (id: string, patch: Partial<Q>) =>
		setQuestions((prev) =>
			prev.map((q) => (q.id === id ? { ...q, ...patch } : q)),
		)

	const addOption = (qid: string) =>
		setQuestions((prev) =>
			prev.map((q) =>
				q.id === qid
					? {
							...q,
							options: [
								...(q.options || []),
								{ text: '', isCorrect: false },
							],
					  }
					: q,
			),
		)

	const updateOption = (
		qid: string,
		idx: number,
		patch: { text?: string; isCorrect?: boolean },
	) =>
		setQuestions((prev) =>
			prev.map((q) =>
				q.id === qid
					? {
							...q,
							options: (q.options || []).map((o, i) =>
								i === idx ? { ...o, ...patch } : o,
							),
					  }
					: q,
			),
		)

	const removeOption = (qid: string, idx: number) =>
		setQuestions((prev) =>
			prev.map((q) =>
				q.id === qid
					? {
							...q,
							options: (q.options || []).filter(
								(_, i) => i !== idx,
							),
					  }
					: q,
			),
		)

	const handleSubmit = async () => {
		const payload: CreateQuizDto = {
			title: title.trim(),
			questions: questions.map((q, i) => {
				const { id, ...rest } = q
				return { ...rest, order: i }
			}),
		}
		const created = await create.mutateAsync(payload)
		router.push(`/quizzes/${created.id}`)
	}

	const canSubmit =
		title.trim().length > 0 && questions.length > 0 && !create.isPending

	return (
		<div className={s.wrap}>
			<h1 className={s.title}>Create Quiz</h1>

			<div className={s.block}>
				<label className={s.label}>Title</label>
				<input
					className={s.input}
					placeholder="Quiz title"
					value={title}
					onChange={(e) => setTitle(e.target.value)}
				/>
			</div>

			<div className={s.actions}>
				<span className={s.muted}>Add question:</span>
				<button className={s.btn} onClick={() => addQuestion('input')}>
					Input
				</button>
				<button
					className={s.btn}
					onClick={() => addQuestion('boolean')}
				>
					Boolean
				</button>
				<button
					className={s.btn}
					onClick={() => addQuestion('checkbox')}
				>
					Checkbox
				</button>
			</div>

			<ol className={s.list}>
				{questions.map((q, idx) => (
					<li key={q.id} className={s.card}>
						<div className={s.qHead}>
							<div className={s.qTitle}>
								#{idx + 1} — {q.type}
							</div>
							<button
								className={s.delete}
								onClick={() => removeQuestion(q.id)}
							>
								Remove
							</button>
						</div>

						<div className={s.block}>
							<label className={s.label}>Text</label>
							<input
								className={s.input}
								value={q.text}
								onChange={(e) =>
									updateQuestion(q.id, {
										text: e.target.value,
									})
								}
								placeholder="Question text"
							/>
						</div>

						{q.type === 'boolean' && (
							<div className={s.blockRow}>
								<label className={s.label}>Correct</label>
								<select
									className={s.select}
									value={String(q.answerBoolean)}
									onChange={(e) =>
										updateQuestion(q.id, {
											answerBoolean:
												e.target.value === 'true',
										})
									}
								>
									<option value="true">True</option>
									<option value="false">False</option>
								</select>
							</div>
						)}

						{q.type === 'input' && (
							<div className={s.block}>
								<label className={s.label}>Correct text</label>
								<input
									className={s.input}
									value={q.correctText || ''}
									onChange={(e) =>
										updateQuestion(q.id, {
											correctText: e.target.value,
										})
									}
									placeholder="Correct answer"
								/>
							</div>
						)}

						{q.type === 'checkbox' && (
							<div className={s.block}>
								<div
									className={s.label}
									style={{ marginBottom: 8 }}
								>
									Options
								</div>
								<div className={s.options}>
									{(q.options || []).map((o, i) => (
										<div key={i} className={s.optionRow}>
											<input
												className={s.input}
												value={o.text}
												onChange={(e) =>
													updateOption(q.id, i, {
														text: e.target.value,
													})
												}
												placeholder={`Option ${i + 1}`}
											/>
											<label className={s.check}>
												<input
													type="checkbox"
													checked={!!o.isCorrect}
													onChange={(e) =>
														updateOption(q.id, i, {
															isCorrect:
																e.target
																	.checked,
														})
													}
												/>
												correct
											</label>
											<button
												className={s.deleteSm}
												onClick={() =>
													removeOption(q.id, i)
												}
											>
												✕
											</button>
										</div>
									))}
								</div>
								<button
									className={s.btnSmall}
									onClick={() => addOption(q.id)}
								>
									+ add option
								</button>
							</div>
						)}
					</li>
				))}
			</ol>

			<div className={s.footer}>
				<button
					className={s.btnAccent}
					onClick={handleSubmit}
					disabled={!canSubmit}
				>
					{create.isPending ? 'Saving…' : 'Save Quiz'}
				</button>
				{create.isError && (
					<div className={s.err}>
						Error: {(create.error as Error).message}
					</div>
				)}
			</div>
		</div>
	)
}
