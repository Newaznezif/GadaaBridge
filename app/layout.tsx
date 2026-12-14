import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gadaa Bridge | Youth, Dialogue & Progress',
  description: 'Connecting institutions and young people through dialogue, leadership, digital skills and community action in Oromia, Ethiopia.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
