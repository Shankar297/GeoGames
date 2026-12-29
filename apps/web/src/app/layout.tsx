import type { Metadata } from 'next';
import './globals.css';
import { LocaleProvider } from '../context/LocaleContext';
import { ProgressProvider } from '../context/ProgressContext';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';

export const metadata: Metadata = {
  title: 'World Geography Games - Learn Countries, Capitals & Flags',
  description: 'Interactive geography learning platform with real political world map games, countries, capitals, flags, US states, rivers, and oceans.',
  keywords: ['world geography games', 'geography quiz', 'map games', 'learn countries', 'flags quiz', 'capitals game']
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#e0f2fe] text-slate-900 flex flex-col min-h-screen antialiased">
        <LocaleProvider>
          <ProgressProvider>
            <Navigation />
            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              {children}
            </main>
            <Footer />
          </ProgressProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
