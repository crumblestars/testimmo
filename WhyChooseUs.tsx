import { motion } from 'framer-motion';
import { Award, Users, Shield, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Expertise',
    description: 'Plus de 15 ans d\'expérience dans l\'immobilier de prestige à Marrakech. Une connaissance approfondie du marché local.',
  },
  {
    icon: Users,
    title: 'Accompagnement',
    description: 'Un suivi personnalisé à chaque étape de votre projet, de la recherche à la signature finale.',
  },
  {
    icon: Shield,
    title: 'Transactions sécurisées',
    description: 'Une rigueur absolue dans la vérification juridique et administrative de chaque transaction.',
  },
];

export const WhyChooseUs = () => {
  return (
    <section className="py-24 lg:py-32 bg-stone-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">Notre signature</span>
            <h2 className="font-display text-4xl md:text-5xl text-primary mt-4 mb-6 leading-tight">
              Pourquoi choisir
              <br />
              <span className="font-serif-elegant italic font-light text-gold">Amanouz Groupement</span>
            </h2>
            <div className="divider-gold w-24 mb-6" />
            <p className="text-muted-foreground leading-relaxed">
              Depuis notre fondation, nous avons accompagné des centaines de clients dans la réalisation 
              de leurs projets immobiliers, avec une exigence constante de qualité et de discrétion.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900&q=80"
              alt="Architecture marocaine"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white p-8 rounded-lg border border-border/50 hover:shadow-xl transition-shadow duration-500 group"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/5 group-hover:bg-gold/10 transition-colors mb-6">
                <feature.icon className="h-6 w-6 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-xl text-primary mb-3">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
