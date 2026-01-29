'use client';

import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Scale, Briefcase, Building2, Landmark } from "lucide-react";
import { motion } from "framer-motion";

const areas = [
  { icon: Scale, title: "Direito Civil", description: "Suporte completo em questões cíveis, incluindo contratos, direito de família e disputas de propriedade." },
  { icon: Briefcase, title: "Direito do Trabalho", description: "Assessoria especializada para empregadores e empregados em todos os aspectos do direito trabalhista." },
  { icon: Building2, title: "Direito Empresarial", description: "Orientação estratégica para empresas, desde a constituição até transações complexas." },
  { icon: Landmark, title: "Direito Previdenciário", description: "Navegando pelas complexidades dos benefícios e requerimentos previdenciários." },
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

export function PracticeAreas() {
  return (
    <motion.section 
      id="practice-areas" 
      className="py-20 sm:py-32 bg-background"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div className="text-center max-w-3xl mx-auto" variants={itemVariants}>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-foreground">
            Nossas Áreas de Atuação
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Oferecemos expertise especializada em diversas áreas do direito para fornecer suporte completo aos nossos clientes.
          </p>
        </motion.div>
        <motion.div 
          className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
        >
          {areas.map((area) => (
            <motion.div key={area.title} variants={itemVariants}>
              <Card className="text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full border-border/60">
                <CardHeader className="flex-1 flex flex-col justify-start items-center p-8">
                  <div className="flex items-center justify-center h-14 w-14 rounded-lg bg-primary text-accent">
                    <area.icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <CardTitle className="mt-6 font-headline text-xl">{area.title}</CardTitle>
                  <CardDescription className="mt-2 text-base leading-relaxed">{area.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
