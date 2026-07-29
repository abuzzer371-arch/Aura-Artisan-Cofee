import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Aura Artisan Coffee — Premium Organic Coffee & Single Origin Roasts',
  description: 'Handcrafted, single-origin organic coffee beans ethically sourced and roasted in small batches. Experience pure, sustainable flavor.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
