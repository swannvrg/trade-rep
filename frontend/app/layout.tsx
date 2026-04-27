import type { Metadata } from 'next';
import './globals.css';
import { DemoProvider } from '@/components/DemoProvider';
import { AppShell } from '@/components/AppShell';

export const metadata: Metadata = {
  title: "Trade Republic Dashboard",
  description: "Analyse your Trade Republic portfolio with AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="dark">
      <body className="bg-[#0f0f0f] text-white min-h-screen antialiased">
        <DemoProvider>
          <AppShell>{children}</AppShell>
        </DemoProvider>
      </body>
    </html>
  );
}
