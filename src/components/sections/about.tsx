'use client';

import { motion, useInView, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

// Helper component for the count-up animation
function AnimatedNumber({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string; }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView && ref.current) {
        const controls = animate(0, value, {
            duration: 2,
            ease: 'easeOut',
            onUpdate(latest) {
                if (ref.current) {
                    ref.current.textContent = prefix + Math.round(latest) + suffix;
                }
            }
        });
        return () => controls.stop();
    }
  }, [isInView, value, prefix, suffix]);

  return <p ref={ref} className="text-3xl sm:text-4xl font-bold text-primary">{prefix}0{suffix}</p>;
}

const stats = [
  { value: 10, prefix: "+", label: "Anos de experiência" },
  { value: 98, suffix: "%", label: "Taxa de sucesso" },
  { value: 500, prefix: "+", label: "Clientes satisfeitos" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export function About() {
  const foregroundImage = PlaceHolderImages.find(p => p.id === 'about-foreground');
  const backgroundImage = PlaceHolderImages.find(p => p.id === 'about-background');

  return (
    <motion.section 
      id="about" 
      className="py-20 sm:py-32 bg-background overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Text Content */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl font-headline text-foreground">
              Expertise, inovação e resultados jurídicos
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Loiola e Siqueira – Advocacia é um escritório dedicado a fornecer soluções jurídicas estratégicas e personalizadas. Nossa fundação é construída sobre um profundo compromisso com nossos clientes, guiada por valores fundamentais que garantem confiança e entregam resultados.
            </p>
            <div className="mt-12 grid grid-cols-3 gap-x-6 gap-y-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <AnimatedNumber value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image Composition */}
          <motion.div className="relative h-[350px] sm:h-[500px] flex items-center justify-center lg:-mr-24" variants={itemVariants}>
            {backgroundImage && (
              <motion.div 
                className="group absolute top-0 right-0 h-[80%] sm:h-[90%] w-[90%] sm:w-full rounded-lg overflow-hidden shadow-xl"
                initial={{ x: 40, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
              >
                <Image
                  src={backgroundImage.imageUrl}
                  alt={backgroundImage.description}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint={backgroundImage.imageHint}
                />
                <div className="absolute inset-0 bg-black/20"></div>
              </motion.div>
            )}
            {foregroundImage && (
              <motion.div 
                className="group absolute bottom-0 left-0 h-[60%] sm:h-[65%] w-[70%] sm:w-[75%] rounded-lg overflow-hidden shadow-2xl border-4 border-background"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
              >
                <Image
                  src={foregroundImage.imageUrl}
                  alt={foregroundImage.description}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint={foregroundImage.imageHint}
                />
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
