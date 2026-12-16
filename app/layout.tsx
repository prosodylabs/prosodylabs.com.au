import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'Prosody Labs', template: '%s · Prosody Labs' },
  description: 'An independent research laboratory in Perth, Western Australia, working on language, prosody, interactive voice companions and non-linear recurrent architectures.',
  icons: { icon: '/mochi/icon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-AU">
    <body>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="wrap">{children}</main>
      <Footer />
    </body>
  </html>
}
