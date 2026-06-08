export const metadata = {
  title: 'AOWL Sanity Studio',
  description: 'Manage content for AOWL',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
