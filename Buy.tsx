import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useProperties } from '@/hooks/useProperties';
import { Property } from '@/types';
import { PropertyCard } from '@/components/properties/PropertyCard';
import { PropertyFilters } from '@/components/properties/PropertyFilters';
import { SkeletonCard } from '@/components/properties/SkeletonCard';

const Buy = () => {
  const { properties, loading } = useProperties('sale');
  const [filtered, setFiltered] = useState<Property[]>([]);

  useEffect(() => {
    setFiltered(properties);
  }, [properties]);

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-stone-50 py-16 lg:py-24 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">Vente</span>
            <h1 className="font-display text-4xl md:text-5xl text-primary mt-4 mb-6">
              Biens à vendre
            </h1>
            <div className="divider-gold w-24 mx-auto mb-6" />
            <p className="text-muted-foreground">
              Découvrez notre collection exclusive de biens disponibles à l'achat à Marrakech.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <PropertyFilters properties={properties} onFilter={setFiltered} />

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground font-display text-xl">
                Aucun bien ne correspond à vos critères
              </p>
            </div>
          ) : (
            <>
              <p className="text-sm text-muted-foreground mb-6">
                {filtered.length} bien{filtered.length > 1 ? 's' : ''} trouvé{filtered.length > 1 ? 's' : ''}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filtered.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Buy;
