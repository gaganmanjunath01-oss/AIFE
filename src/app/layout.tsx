import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import Navigation from '@/components/Navigation';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FootyVenue - Football Match-Day Experience & Stadium Reviews',
  description: 'Evaluate ticket prices, seat quality, food choices, and match-day atmospheres at football stadiums worldwide.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <AppProvider>
          <Navigation />
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </main>
          
          {/* Footer */}
          <footer className="border-t border-neutral-900 bg-[#07080a] py-8 mt-12 text-center text-sm text-neutral-500 border-neutral-800/10 light:border-slate-200 light:bg-slate-100">
            <div className="max-w-7xl mx-auto px-4">
              <p className="font-semibold text-neutral-300 light:text-neutral-700">FootyVenue &copy; {new Date().getFullYear()}</p>
              <p className="text-xs mt-2 text-neutral-500">Discover and rate the ultimate football match-day experiences worldwide. Built for supporters, by supporters.</p>
            </div>
          </footer>
        </AppProvider>
      </body>
    </html>
  );
}
