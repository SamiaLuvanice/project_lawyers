'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { WhatsappIcon } from '@/components/whatsapp-icon';
import Link from 'next/link';

const formSchema = z.object({
  name: z.string().min(2, { message: "O nome deve ter pelo menos 2 caracteres." }),
  email: z.string().email({ message: "Por favor, insira um email válido." }),
  phone: z.string().optional(),
  message: z.string().min(10, { message: "A mensagem deve ter pelo menos 10 caracteres." }),
});

const itemVariants = (delay: number) => ({
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay,
    },
  },
});

export function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Mensagem Enviada!",
      description: "Obrigado por entrar em contato. Retornaremos em breve.",
    });
    form.reset();
  }

  return (
    <motion.section 
      id="contact" 
      className="py-20 sm:py-32 bg-background"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-2 lg:gap-24 items-center">
          <motion.div 
            className="flex flex-col justify-center"
            variants={itemVariants(0.2)}
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-foreground">
              Agende uma Consulta
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Pronto para discutir suas necessidades legais? Entre em contato para agendar uma consulta confidencial com um de nossos advogados experientes. Estamos aqui para fornecer a orientação estratégica que você precisa.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg rounded-full">
                <Link href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer">
                  <WhatsappIcon className="h-6 w-6 mr-2" />
                  Contato via WhatsApp
                </Link>
              </Button>
            </div>
          </motion.div>
          <motion.div variants={itemVariants(0.4)}>
            <Card className="mt-12 lg:mt-0 shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Envie-nos uma Mensagem</CardTitle>
                <CardDescription>Preencha o formulário abaixo e entraremos em contato.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome Completo</FormLabel>
                          <FormControl><Input placeholder="Seu nome" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Endereço de Email</FormLabel>
                          <FormControl><Input type="email" placeholder="seu.email@exemplo.com" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Telefone (Opcional)</FormLabel>
                          <FormControl><Input placeholder="+55 (DDD) 99999-9999" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sua Mensagem</FormLabel>
                          <FormControl><Textarea rows={4} placeholder="Descreva brevemente sua questão jurídica..." {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-md rounded-full">Enviar Mensagem</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
