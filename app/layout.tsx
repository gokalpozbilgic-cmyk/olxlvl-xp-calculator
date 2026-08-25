import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://xp-service-calculator.gokalpozbilgic.chatgpt.site'),
  title: 'XP Service Calculator',
  description:
    'Exact Growtopia leveling XP calculator with optimized fastest and cheapest service combinations.',
  openGraph: {
    title: 'XP Service Calculator',
    description: 'Growtopia Leveling Calculator',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1731,
        height: 909,
        alt: 'XP Service Calculator — Growtopia Leveling Calculator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'XP Service Calculator',
    description: 'Growtopia Leveling Calculator',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
