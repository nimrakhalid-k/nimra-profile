import { Caveat, DM_Sans } from 'next/font/google';
import '../styles/globals.css';
import { site } from '../lib/site';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500'],
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  weight: ['400'],
});

export const metadata = {
  title: site.title,
  description: site.description,
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: site.title,
    description: site.description,
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${caveat.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
