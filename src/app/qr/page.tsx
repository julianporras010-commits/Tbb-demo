import type { Metadata } from 'next';
import Link from 'next/link';
import { Logo } from '@/components/marca/Logo';
import { GeneradorQR } from '@/components/qr/GeneradorQR';

export const metadata: Metadata = {
  title: 'QR de mesa',
  robots: { index: false },
};

export default function PaginaQR() {
  return (
    <>
      <header className="controles-qr mx-auto max-w-5xl px-5 pt-6">
        <Link href="/" aria-label="The Burger Bistro, inicio">
          <Logo className="h-12 w-auto" titulo="" />
        </Link>
      </header>
      <main>
        <GeneradorQR />
      </main>
    </>
  );
}
