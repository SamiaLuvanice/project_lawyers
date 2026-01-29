'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const teamMembers = [
  {
    name: 'Dr. Loiola',
    role: 'Sócio Fundador',
    description: 'Com vasta experiência em direito empresarial, Dr. Loiola lidera o escritório com uma abordagem estratégica e foco em resultados.',
    imageId: 'team-loiola'
  },
  {
    name: 'Dra. Bruna Siqueira',
    role: 'Sócio Fundadora',
    description: 'Especialista em direito civil e de família, Dra. Siqueira é reconhecida por sua dedicação e atendimento humanizado aos clientes.',
    imageId: 'team-bruna'
  },
  {
    name: 'Rana',
    role: 'Estagiária',
    description: 'Estudante de direito dedicada, Rana apoia a equipe com pesquisas aprofundadas e um entusiasmo contagiante pelo aprendizado.',
    imageId: 'team-rana'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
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

export function Team() {
  const teamImages = PlaceHolderImages.filter(p => p.id.startsWith('team-'));

  return (
    <motion.section
      id="team"
      className="py-20 sm:py-32 bg-card"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div className="text-center max-w-3xl mx-auto" variants={itemVariants}>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-foreground">
            Nossa Equipe
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Conheça os profissionais dedicados que fazem a diferença em Loiola e Siqueira.
          </p>
        </motion.div>

        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
          variants={containerVariants}
        >
          {teamMembers.map((member) => {
            const memberImage = teamImages.find(img => img.id === member.imageId);
            return (
              <motion.div key={member.name} variants={itemVariants}>
                <Card className="group overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full bg-background">
                  {memberImage && (
                     <div className="relative aspect-square w-full overflow-hidden">
                        <Image
                            src={memberImage.imageUrl}
                            alt={`Retrato de ${member.name}`}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            data-ai-hint={memberImage.imageHint}
                        />
                     </div>
                  )}
                  <CardContent className="p-6 text-center flex-1 flex flex-col">
                    <h3 className="font-headline text-2xl font-semibold text-foreground">{member.name}</h3>
                    <p className="text-accent font-semibold mt-1">{member.role}</p>
                    <p className="text-muted-foreground mt-4 text-sm flex-grow">{member.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
}
