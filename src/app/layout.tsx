import './globals.css';
import { Inter } from 'next/font/google';
import { Metadata } from 'next';

export const inter = Inter({
    subsets: ['latin'],
    display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://mutaqin.me'),
  title: "Muhammad Ilham Mutaqin",
  description: "Hi, everyone! I'm Muhammad Ilham Mutaqin a web developer.",
  keywords: "ilham, Ilham, Muhammad Ilham, Muhammad ilham, muhammad Ilham, muhammad ilham, Muhammad Ilham Mutaqin, Muhammad ilham mutaqin, muhammad Ilham mutaqin, muhammad ilham Mutaqin, Muhammad Ilham mutaqin, muhammad Ilham Mutaqin, muhammad Ilham mutaqin, Muhammad ilham Mutaqin, muhammad ilham mutaqin, mutaqin, Mutaqin, mutaqinmi, Mutaqinmi",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: "website",
    url: "https://mutaqin.me",
    title: "Muhammad Ilham Mutaqin",
    description: "Hi, everyone! I'm Muhammad Ilham Mutaqin a web developer.",
    siteName: "Muhammad Ilham Mutaqin",
    images: [
      {
        url: "https://mutaqin.me/opengraph-image.png",
      }
    ]
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.className}`}>
      <body>{children}</body>
    </html>
  )
}
