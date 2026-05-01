import type { Metadata } from "next"
import { SessionProvider } from "next-auth/react"
import { getServerSession } from "next-auth/next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Modern Next.js App",
  description: "A modern Next.js application with authentication and SQLite",
  icons: {
    icon: "/favicon.ico",
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession()

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <SessionProvider session={session}>
          {children}
        </SessionProvider>
      </body>
    </html>
  )
}