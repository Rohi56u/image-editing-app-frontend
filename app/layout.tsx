import './globals.css'

export const metadata = {
  title: 'Image Edit App',
  description: 'Frontend for image editing jobs',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-mono min-h-screen">
        <main className="min-h-screen p-4">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-4xl font-bold text-[var(--primary)] mb-2">
                IMAGE EDIT APP
              </h1>
              <p className="text-[var(--muted)]">
                [FRONTEND INTERFACE]
              </p>
            </header>
            {children}
          </div>
        </main>
      </body>
    </html>
  )
}
