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
  title: 'XP Service Calculator',
  description:
    'Exact Growtopia leveling XP calculator with optimized fastest and cheapest service combinations.',
  openGraph: {
    title: 'XP Service Calculator',
    description: 'Growtopia Leveling Calculator',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'XP Service Calculator',
    description: 'Growtopia Leveling Calculator',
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
