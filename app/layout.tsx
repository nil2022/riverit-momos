import type { Metadata } from 'next';
import { DM_Sans, DM_Serif_Display } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-dm-serif',
  display: 'swap',
});

const SITE_URL = process.env.SITE_URL;

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: 'Riverit Momos — A little fold. A lot of flavour.',
  description:
    'Riverit Kitchen — Freshly folded, happily devoured. Explore steamed, golden fried, smoky tandoori, and chilli gravy veg & chicken momos crafted daily.',
  keywords: [
    'Riverit Momos',
    'Riverit Kitchen',
    'Riverit',
    'freshly folded momos',
    'handmade momos',
    'steamed momos',
    'veg steamed momos',
    'chicken steamed momos',
    'golden fried momos',
    'smoky tandoori momos',
    'chilli gravy momos',
    'spicy red chilli momo dip',
    'dumplings delivery',
    'artisanal momos',
  ],
  authors: [{ name: 'Riverit Kitchen' }],
  creator: 'Riverit Kitchen',
  publisher: 'Riverit Kitchen',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Riverit Momos',
    title: 'Riverit Momos — Little folds. Big feelings.',
    description:
      'Freshly folded, happily devoured. Discover Riverit Kitchen’s steamed, crispy, smoky tandoori, and chilli gravy momos.',
    images: [
      {
        url: '/og-preview.png',
        width: 1440,
        height: 900,
        alt: 'Riverit Momos — Little folds. Big feelings.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Riverit Momos — Little folds. Big feelings.',
    description:
      'Freshly folded, happily devoured. Discover Riverit Kitchen’s steamed, crispy, smoky tandoori, and chilli gravy momos.',
    images: ['/og-preview.png'],
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSerifDisplay.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
