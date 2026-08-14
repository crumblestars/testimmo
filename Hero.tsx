import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
      {/* Image de fond */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1920&q=85"
          alt="Villa de luxe à Marrakech"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      </div>

      {/* Contenu */}
      <div className="relative h-full container mx-auto px-4 lg:px-8 flex flex-col justify-center items-center text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <div className="inline-block px-6 py-2 border border-gold/50 rounded-full backdrop-blur-sm bg-white/5">
            <span className="text-xs tracking-[0.3em] uppercase text-gold-200 font-medium">
              Immobilier d'Exception à Marrakech
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-tight text-balance max-w-5xl"
        >
          Votre partenaire
          <br />
          <span className="text-gradient-gold font-serif-elegant italic font-light">
            immobilier
          </span>{' '}
          à Marrakech
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 text-base sm:text-lg text-stone-100/90 max-w-2xl font-light leading-relaxed"
        >
          Découvrez une collection unique de biens d'exception, alliant l'élégance 
          de l'architecture marocaine et le raffinement contemporain.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 flex flex-col sm:flex-row gap-4"
        >
          <Button asChild size="lg" variant="gold" className="min-w-[220px]">
            <Link to="/acheter">Voir les biens à vendre</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="min-w-[220px] bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-primary"
          >
            <Link to="/louer">Voir les biens à louer</Link>
          </Button>
        </motion.div>
      </div>

      {/* Indicateur de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="h-8 w-8" />
        </motion.div>
      </motion.div>
    </section>
  );
};
