import { motion } from 'framer-motion';
import { Award, Heart, Shield, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const values = [
  {
    icon: Award,
    title: 'Excellence',
    description: 'Une exigence permanente dans la sélection et la présentation de nos biens.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Un amour profond pour Marrakech et son patrimoine architectural unique.',
  },
  {
    icon: Shield,
    title: 'Confiance',
    description: 'Une transparence absolue et un accompagnement juridique rigoureux.',
  },
  {
    icon: Users,
    title: 'Proximité',
    description: 'Une relation humaine privilégiée avec chacun de nos clients.',
  },
];

const About = () => {
  return (
    <div className="pt-24">
      <section className="bg-stone-50 py-20 lg:py-28 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">À propos</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary mt-4 mb-6 leading-tight">
              L'art de
              <br />
              <span className="font-serif-elegant italic font-light text-gold">l'immobilier d'exception</span>
            </h1>
            <div className="divider-gold w-24 mx-auto mb-6" />
            <p className="text-lg text-muted-foreground leading-relaxed">
              Depuis plus de 15 ans, Amanouz Groupement incarne l'excellence de l'immobilier 
              de prestige à Marrakech.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">Notre histoire</span>
              <h2 className="font-display text-3xl md:text-4xl text-primary mt-4 mb-6">
                Une signature, une vision
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Fondé par des passionnés d'architecture et de patrimoine marocain, 
                  Amanouz Groupement s'est donné pour mission de révéler les plus beaux 
                  biens immobiliers de Marrakech.
                </p>
                <p>
                  Notre nom, <em className="font-serif-elegant text-gold">Amanouz</em>, évoque 
                  l'eau qui murmure — cette fluidité entre tradition et modernité, entre 
                  l'héritage des riads ancestraux et la pureté de l'architecture contemporaine.
                </p>
                <p>
                  Chaque bien que nous présentons est sélectionné avec soin, chaque 
                  transaction est conduite avec rigueur, et chaque client est accompagné 
                  avec une attention personnalisée.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=600&q=80"
                alt=""
                className="aspect-[3/4] object-cover rounded-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80"
                alt=""
                className="aspect-[3/4] object-cover rounded-lg mt-12"
              />
            </motion.div>
          </div>

          <div className="text-center mb-12">
            <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">Nos valeurs</span>
            <h2 className="font-display text-3xl md:text-4xl text-primary mt-4">
              Ce qui nous anime
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center p-8 bg-white rounded-lg border border-border/50 hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 mb-5">
                  <value.icon className="h-6 w-6 text-gold" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl text-primary mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-20">
            <Button asChild size="lg" variant="gold">
              <Link to="/contact">Discutons de votre projet</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
