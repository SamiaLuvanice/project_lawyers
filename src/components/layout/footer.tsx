import { Instagram, Mail } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '../Logo';
import { WhatsappIcon } from '../whatsapp-icon';

export function Footer() {
  return (
    <footer className="bg-secondary border-t">
      <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4 lg:col-span-1">
             <Link href="/" className="flex items-center space-x-3">
              <Logo className="h-8 w-8 text-primary" />
              <span className="font-bold text-xl font-headline text-primary">
                Loiola e Siqueira
              </span>
            </Link>
            <p className="text-muted-foreground text-base">
              Advogados Associados. Excelência em serviços jurídicos.
            </p>
            <div className="flex space-x-4 pt-2">
                <Link href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                  <span className="sr-only">WhatsApp</span>
                  <WhatsappIcon className="h-6 w-6" />
                </Link>
                <Link href="https://www.instagram.com/loiolaesiqueira/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                  <span className="sr-only">Instagram</span>
                  <Instagram className="h-6 w-6" />
                </Link>
                <Link href="mailto:contact@loiola-siqueira.com" className="text-muted-foreground hover:text-foreground">
                  <span className="sr-only">Email</span>
                  <Mail className="h-6 w-6" />
                </Link>
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <h3 className="text-sm font-semibold tracking-wider uppercase font-headline text-foreground">Navegação</h3>
            <ul className="mt-4 space-y-3">
              <li><Link href="#about" className="text-base text-muted-foreground hover:text-foreground">Quem Somos</Link></li>
              <li><Link href="#practice-areas" className="text-base text-muted-foreground hover:text-foreground">Área de atuação</Link></li>
              <li><Link href="#team" className="text-base text-muted-foreground hover:text-foreground">Equipe</Link></li>
              <li><Link href="#noticias" className="text-base text-muted-foreground hover:text-foreground">Notícias</Link></li>
              <li><Link href="#contact" className="text-base text-muted-foreground hover:text-foreground">Fale Conosco</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-sm font-semibold tracking-wider uppercase font-headline text-foreground">Contato</h3>
            <address className="mt-4 space-y-3 text-base text-muted-foreground not-italic">
                <p>123 Legal Ave, Suite 400<br/>Lawtown, LS 54321</p>
                <p>contact@loiola-siqueira.com</p>
                <p>(555) 123-4567</p>
            </address>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-sm font-semibold tracking-wider uppercase font-headline text-foreground">Aviso Legal</h3>
            <p className="mt-4 text-base text-muted-foreground">
            Todas as comunicações são protegidas por sigilo profissional. Este site tem caráter meramente informativo.
            </p>
          </div>

        </div>
        <div className="mt-16 border-t border-border pt-8">
          <p className="text-base text-muted-foreground xl:text-center">
            &copy; {new Date().getFullYear()} Loiola e Siqueira. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
