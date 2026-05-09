
import './globals.css'
import { Toaster } from 'react-hot-toast'

export const metadata = {
  title: 'VELVET NAIL STUDIO',
  description: 'Luxury Nail Salon'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Toaster />
        {children}
      </body>
    </html>
  )
}
