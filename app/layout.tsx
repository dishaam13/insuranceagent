import './globals.css'

export const metadata = {
  title: 'Innovesis AI Marketing Prototype'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="p-8">{children}</body>
    </html>
  )
}