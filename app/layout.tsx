import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Ahmad Tantra - Software Engineer & AI Enthusiast',
  description: 'Software engineer passionate about building impactful digital products, SaaS platforms, and AI-powered solutions. Focused on mastering fullstack development and creating technology that empowers people.',
  keywords: [
    'Software Engineer',
    'Fullstack Developer',
    'SaaS',
    'Artificial Intelligence',
    'Web Development',
    'Ahmad Tantra'
  ],
  authors: [{ name: 'Ahmad Tantra' }],
  openGraph: {
    title: 'Ahmad Tantra - Software Engineer & AI Enthusiast',
    description: 'Building impactful digital products and AI solutions with a focus on fullstack development and global scalability.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ahmad Tantra - Software Engineer & AI Enthusiast',
    description: 'Building impactful digital products and AI solutions with a focus on fullstack development and global scalability.',
  },
  generator: 'v0.dev'
}



export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} md:pl-80`}>
        <main className="px-6 py-8">
          {children}
        </main>
      </body>
    </html>
  ) 
}
