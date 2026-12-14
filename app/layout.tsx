import type { Metadata } from 'next';
import './globals.css';
import { SitePreferencesProvider } from '@/components/site-preferences';

export const metadata: Metadata = {
  title: 'Gadaa Bridge | Youth, Dialogue & Progress',
  description: 'Connecting institutions and young people through dialogue, leadership, digital skills and community action in Oromia, Ethiopia.',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: ['/icon.svg'],
    apple: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><SitePreferencesProvider>{children}</SitePreferencesProvider></body></html>;
}
