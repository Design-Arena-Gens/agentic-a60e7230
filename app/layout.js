export const metadata = {
  title: 'Letter from Basic Society',
  description: 'A letter from basic society',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: 'Georgia, serif' }}>
        {children}
      </body>
    </html>
  )
}
