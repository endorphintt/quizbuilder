import ky from 'ky'

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5050'

export const http = ky.create({
	prefixUrl: baseURL.replace(/\/+$/, ''),
	headers: { 'Content-Type': 'application/json' },
	hooks: {
		afterResponse: [
			async (_req, _opts, res) => {
				if (!res.ok) {
					let message = `HTTP ${res.status}`
					try {
						const data = await res.clone().json()
						if (data?.message)
							message = Array.isArray(data.message)
								? data.message.join(', ')
								: data.message
					} catch {}
					throw new Error(message)
				}
			},
		],
	},
})
