'use client';

import { Users, Award, MessageCircle, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  { name: 'Atendimento Personalizado', description: 'Tratamos cada caso com a atenção única que ele merece, focando em soluções centradas no cliente.', icon: Users },
  { name: 'Advogados Experientes', description: 'Nossa equipe é composta por profissionais jurídicos altamente qualificados e experientes, comprometidos com sua causa.', icon: Award },
  { name: 'Comunicação Clara', description: 'Mantemos uma comunicação aberta e transparente, garantindo que você esteja sempre informado e fortalecido.', icon: MessageCircle },
  { name: 'Abordagem Estratégica', description: 'Empregamos uma mentalidade jurídica preventiva e estratégica para antecipar desafios e garantir resultados favoráveis.', icon: BrainCircuit },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0, scale: 0.95 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

export function Differentiators() {
  return (
    <motion.section 
      id="differentiators" 
      className="py-20 sm:py-32 bg-card"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div 
          className="text-center max-w-3xl mx-auto"
          variants={{
            hidden: { y: 20, opacity: 0 },
            visible: {
              y: 0,
              opacity: 1,
              transition: { duration: 0.5, ease: 'easeOut' }
            }
          }}
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-foreground">Nossos Diferenciais</h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Nosso compromisso com a excelência e o sucesso do cliente nos diferencia. Descubra as vantagens de ser um parceiro de Loiola e Siqueira.
          </p>
        </motion.div>
        
        <motion.div 
          className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
        >
          {features.map((feature) => (
            <motion.div key={feature.name} variants={itemVariants}>
              <Card className="text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full border-border/60 bg-background">
                <CardHeader className="flex-1 flex flex-col justify-start items-center p-8">
                  <div className="flex items-center justify-center h-14 w-14 rounded-lg bg-primary text-accent shadow-md">
                    <feature.icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <CardTitle className="mt-6 font-headline text-xl">{feature.name}</CardTitle>
                  <CardDescription className="mt-2 text-base leading-relaxed">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
