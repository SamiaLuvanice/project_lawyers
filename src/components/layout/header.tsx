'use client';
import { cn } from '@/lib/utils';
import { Instagram, Mail, Menu } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Logo } from '../Logo';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { WhatsappIcon } from '../whatsapp-icon';

const navLinks = [
    { href: "#about", label: "Quem Somos" },
    { href: "#practice-areas", label: "Área de atuação" },
    { href: "#team", label: "Equipe" },
    { href: "#noticias", label: "Notícias" },
    { href: "#contact", label: "Fale Conosco" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const headerClasses = cn(
    "sticky top-0 z-50 w-full transition-colors duration-300 ease-in-out border-b border-border/40 bg-background/95 backdrop-blur-sm"
  );

  const linkColor = "text-muted-foreground hover:text-foreground transition-colors";
  const iconColor = "text-muted-foreground hover:text-foreground transition-colors";
  const logoColor = "text-primary";

  return (
    <header className={headerClasses}>
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-8">
        <div className="flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Logo className={cn("h-8 w-8", logoColor)} />
            <span className={cn("hidden font-bold sm:inline-block font-headline text-lg", logoColor)}>
              Loiola e Siqueira
            </span>
          </Link>
        </div>
        <div className="flex items-center gap-4">
            <nav className="hidden items-center gap-6 text-sm md:flex">
                {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} className={linkColor}>
                        {link.label}
                    </Link>
                ))}
            </nav>
            <div className="hidden md:flex items-center gap-3">
                <Link href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                    <WhatsappIcon className={cn("h-5 w-5", iconColor)} />
                </Link>
                <Link href="https://www.instagram.com/loiolaesiqueira/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <Instagram className={cn("h-5 w-5", iconColor)} />
                </Link>
                <Link href="mailto:contact@loiola-siqueira.com" aria-label="Email">
                    <Mail className={cn("h-5 w-5", iconColor)} />
                </Link>
            </div>
             <Button asChild size="sm" className="hidden sm:flex ml-4 rounded-full px-6 shadow-md bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="#contact">Agende uma Consulta</Link>
            </Button>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                    <Button variant="ghost" className="md:hidden text-primary hover:bg-accent">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Toggle Menu</span>
                    </Button>
                </SheetTrigger>
                  <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                      <nav className="flex flex-col gap-6 text-lg mt-8">
                          {navLinks.map((link) => (
                              <Link
                                  key={link.href}
                                  href={link.href}
                                  className="transition-colors hover:text-foreground text-muted-foreground"
                                  onClick={() => setIsOpen(false)}
                              >
                                  {link.label}
                              </Link>
                          ))}
                      </nav>
                      <div className="flex items-center gap-4 mt-8">
                          <Link href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                              <WhatsappIcon className="h-6 w-6 text-muted-foreground hover:text-foreground transition-colors" />
                          </Link>
                          <Link href="https://www.instagram.com/loiolaesiqueira/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                              <Instagram className="h-6 w-6 text-muted-foreground hover:text-foreground transition-colors" />
                          </Link>
                          <Link href="mailto:contact@loiola-siqueira.com" aria-label="Email">
                              <Mail className="h-6 w-6 text-muted-foreground hover:text-foreground transition-colors" />
                          </Link>
                      </div>
                      <Button asChild size="lg" className="mt-8 w-full rounded-full px-6 shadow-md bg-primary text-primary-foreground hover:bg-primary/90">
                          <Link href="#contact" onClick={() => setIsOpen(false)}>Agende uma Consulta</Link>
                      </Button>
                  </SheetContent>
              </Sheet>
        </div>
      </div>
    </header>
  );
}
