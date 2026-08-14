import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const ContactSection = () => {
  return (
    <section className="py-24 lg:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.3em] uppercase text-gold font-medium"
          >
            Parlons de votre projet
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl mt-4 mb-6 leading-tight"
          >
            Trouvons ensemble
            <br />
            <span className="font-serif-elegant italic font-light text-gold-200">votre bien d'exception</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-stone-100/80 leading-relaxed mb-10"
          >
            Notre équipe d'experts est à votre disposition pour vous accompagner 
            dans la réalisation de votre projet immobilier.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Button asChild size="lg" variant="gold">
              <Link to="/contact">
                Nous contacter <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <a href="tel:+212601951677">
                <Phone className="mr-2 h-4 w-4" /> +212 601-951677
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-primary-700"
          >
            <div className="flex items-center justify-center gap-3 text-sm">
              <Phone className="h-4 w-4 text-gold" />
              <span>+212 601-951677 · +212 672-771952</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-sm">
              <Mail className="h-4 w-4 text-gold" />
              <span>amanouz.info@gmail.com</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-sm">
              <MapPin className="h-4 w-4 text-gold" />
              <span>Marrakech, Maroc</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
