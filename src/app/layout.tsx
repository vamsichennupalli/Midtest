import type { Metadata } from 'next';
import { Poppins, Sora } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: "Medhify — Go from Zero to AI-Ready in 12 Weeks",
    template: '%s | Medhify',
  },
  description:
    "India's AI Skills Training Platform. 400+ graduates. Live weekend cohorts. Real projects. 67% land AI jobs in 3 months. Next cohort starts July 15.",
  keywords: ['AI training India', 'AI cohort', 'learn AI India', 'AI bootcamp', 'AI upskilling'],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Medhify',
    title: "Medhify — Go from Zero to AI-Ready in 12 Weeks",
    description: "Live cohorts. Real projects. 400+ graduates. 67% job offers in 3 months.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${sora.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-gray-800">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
