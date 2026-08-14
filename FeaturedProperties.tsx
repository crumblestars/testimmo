import { motion } from 'framer-motion';
import { useFeaturedProperties } from '@/hooks/useProperties';
import { PropertyCard } from '@/components/properties/PropertyCard';
import { SkeletonCard } from '@/components/properties/SkeletonCard';

export const FeaturedProperties = () => {
  const { properties, loading } = useFeaturedProperties();

  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">Sélection</span>
          <h2 className="font-display text-4xl md:text-5xl text-primary mt-4 mb-6">
            Biens en vedette
          </h2>
          <div className="divider-gold w-24 mx-auto mb-6" />
          <p className="text-muted-foreground leading-relaxed">
            Une sélection rigoureuse de nos biens les plus prestigieux, choisis pour leur caractère exceptionnel.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : properties.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
        </div>
      </div>
    </section>
  );
};
