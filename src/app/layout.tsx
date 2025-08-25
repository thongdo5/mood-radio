import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mood Radio',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  );
}
