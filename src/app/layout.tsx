import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { ScrollToTopButton } from '@/components/scroll-to-top-button';

export const metadata: Metadata = {
  title: 'Loiola e Siqueira – Advocacia',
  description: 'Página institucional profissional e moderna para Loiola e Siqueira – Advocacia, transmitindo credibilidade, confiança, ética e excelência jurídica.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body antialiased min-h-screen bg-background")}>
        {children}
        <Toaster />
        <ScrollToTopButton />
      </body>
    </html>
  );
}
