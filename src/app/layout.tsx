import type { Metadata } from 'next';
import { Inter, DM_Sans, Lora } from 'next/font/google';
import './globals.css';
import { TopBar } from '@/components/layout/TopBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileDrawer } from '@/components/layout/MobileDrawer';
import { QuickViewModal } from '@/components/product/QuickViewModal';
import { ToastContainer } from '@/components/ui/ToastContainer';
import { FloatingWhatsApp } from '@/components/ui/FloatingWhatsApp';
import { ScrollProgressBar } from '@/components/common/ScrollProgressBar';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});

const lora = Lora({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-card',
});

export const metadata: Metadata = {
  title: 'TOP ONE NAGINA | Premium Household & Cleaning Essentials',
  description:
    'Explore our complete collection of quality household, kitchen, cleaning, bath accessories, sprayers & pumps, and filament essentials. Contact TOP ONE NAGINA directly on WhatsApp for B2B & wholesale enquiries across Pakistan.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${dmSans.variable} ${lora.variable} min-h-screen flex flex-col font-body bg-[#FCFCFA] text-charcoal-900 antialiased selection:bg-[#153C32] selection:text-white overflow-x-hidden`}
      >
        <ScrollProgressBar />
        <TopBar />
        <Header />
        <main className="flex-1 w-full overflow-x-hidden">{children}</main>
        <Footer />

        {/* Global Overlays & Modals */}
        <MobileDrawer />
        <QuickViewModal />
        <FloatingWhatsApp />
        <ToastContainer />
      </body>
    </html>
  );
}
