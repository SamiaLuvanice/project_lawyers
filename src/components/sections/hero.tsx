'use client';

import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative h-[90vh] min-h-[600px] w-full flex items-center justify-center text-center bg-background">
      {heroImage && (
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover object-center blur-sm brightness-75"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        </motion.div>
      )}
      <div className="absolute inset-0 bg-black/70" />
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 text-primary-foreground"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
      >
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
          Excelência Jurídica, Confiança Inabalável
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-primary-foreground/90">
          Serviços jurídicos estratégicos e personalizados para proteger seus interesses e garantir seu futuro.
        </p>
        <div className="mt-10 flex justify-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg rounded-full px-8">
            <Link href="#contact">Agende uma Consulta</Link>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
