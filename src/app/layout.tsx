import './globals.css';
import type { ReactNode } from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Product Page Optimisation',
  description: 'Demo: product list + product detail with performance optimisations'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">
        <header className="bg-white shadow-sm">
          <div className="container p-4 flex items-center justify-between">
            <Link href="/">
              <h1 className="text-lg font-semibold">Product Page Optimisation</h1>
            </Link>
            <nav>
              <Link href="/" prefetch className="text-sm text-slate-600 hover:underline">
                Products
              </Link>
            </nav>
          </div>
        </header>

        <main className="container py-8">{children}</main>
      </body>
    </html>
  );
}
