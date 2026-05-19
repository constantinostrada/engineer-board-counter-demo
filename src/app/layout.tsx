import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Engineer Board Counter Demo',
  description: 'A clean architecture demo with Next.js, TypeScript, and Prisma',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
