import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { PracticeAreas } from '@/components/sections/practice-areas';
import { Differentiators } from '@/components/sections/differentiators';
import { Contact } from '@/components/sections/contact';
import { InstagramFeed } from '@/components/sections/instagram-feed';
import { Team } from '@/components/sections/team';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <PracticeAreas />
        <Team />
        <Differentiators />
        <InstagramFeed />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
