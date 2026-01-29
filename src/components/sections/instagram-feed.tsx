'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const posts = [
  { id: 'instagram-1' }, { id: 'instagram-2' }, { id: 'instagram-3' },
  { id: 'instagram-4' }, { id: 'instagram-5' }, { id: 'instagram-6' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export function InstagramFeed() {
  const postImages = PlaceHolderImages.filter(p => posts.some(post => post.id === p.id));
  const duplicatedPostImages = [...postImages, ...postImages]; // Duplicate for seamless scroll

  return (
    <motion.section
      id="noticias"
      className="py-20 sm:py-32 bg-card overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div className="text-center max-w-3xl mx-auto" variants={itemVariants}>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-foreground">
            Acompanhe no Instagram
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Siga nosso perfil e fique por dentro das novidades do universo jurídico.
          </p>
        </motion.div>
      </div>

      <motion.div 
        className="mt-20"
        variants={itemVariants}
      >
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
            <div className="flex animate-instagram-scroll hover:[animation-play-state:paused]">
                {duplicatedPostImages.map((postImage, index) => (
                    <Link href="https://www.instagram.com/loiolaesiqueira/" target="_blank" rel="noopener noreferrer" key={`${postImage.id}-${index}`} className="group/item flex-shrink-0 w-64 mx-4">
                        <div className="relative aspect-square w-full overflow-hidden rounded-lg shadow-lg group-hover/item:shadow-xl transition-shadow duration-300">
                             <Image
                                src={postImage.imageUrl}
                                alt={postImage.description}
                                fill
                                className="object-cover transition-transform duration-500 scale-100 group-hover/item:scale-105"
                                data-ai-hint={postImage.imageHint}
                                sizes="256px"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-center">
                                <Instagram className="w-10 h-10 text-white"/>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
      </motion.div>

      <motion.div className="mt-16 text-center" variants={itemVariants}>
          <Button asChild size="lg" className="bg-primary shadow-lg hover:bg-primary/90 text-primary-foreground rounded-full">
            <Link href="https://www.instagram.com/loiolaesiqueira/" target="_blank" rel="noopener noreferrer">
                <Instagram className="mr-2 h-5 w-5"/>
                Ver Perfil
            </Link>
          </Button>
      </motion.div>
    </motion.section>
  );
}
