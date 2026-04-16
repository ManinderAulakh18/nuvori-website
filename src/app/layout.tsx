import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nuvori Care — NDIS SIL Software',
  description: 'Software for Australian NDIS SIL providers. Rostering, payroll-ready timesheets, and incident reporting with 24-hour NDIS deadline tracking.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
