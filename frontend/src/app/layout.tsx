import type { Metadata } from 'next'
import QueryProvider from './query-provider'
import './styles/globals.scss'

export const metadata: Metadata = {
	title: 'Quiz Builder',
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang="en">
			<body>
				<QueryProvider>{children}</QueryProvider>
			</body>
		</html>
	)
}
