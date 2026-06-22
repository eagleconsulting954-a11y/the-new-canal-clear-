import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CanalClear — Maritime Compliance Automation',
  description:
    'Automate compliance filing for all 7 critical maritime waterways. Panama, Suez, Bosporus, Malacca, Cape of Good Hope, Kiel Canal, Saint Lawrence Seaway.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
