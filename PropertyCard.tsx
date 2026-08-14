import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bed, Bath, Maximize, MapPin } from 'lucide-react';
import { Property } from '@/types';
import { Badge } from '@/components/ui/badge';
import { formatPrice, getTypeLabel } from '@/utils/format';

interface Props {
  property: Property;
  index?: number;
}

export const PropertyCard = ({ property, index = 0 }: Props) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/bien/${property.id}`} className="group block">
        <div className="bg-white rounded-lg overflow-hidden border border-border/50 hover:shadow-2xl transition-all duration-500">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
            <img
              src={property.images?.[0] ?? 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'}
              alt={property.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge variant={property.type === 'sale' ? 'default' : 'gold'}>
                {getTypeLabel(property.type)}
              </Badge>
              {property.status !== 'available' && (
                <Badge variant="secondary">{property.status === 'sold' ? 'Vendu' : 'Loué'}</Badge>
              )}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>

          {/* Contenu */}
          <div className="p-6">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="font-display text-xl text-primary leading-tight group-hover:text-gold transition-colors">
                {property.title}
              </h3>
            </div>

            <div className="flex items-center text-muted-foreground text-sm mb-5">
              <MapPin className="h-3.5 w-3.5 mr-1 text-gold" />
              {property.district}
            </div>

            <div className="flex items-center gap-5 text-sm text-muted-foreground pb-5 border-b border-border">
              {property.surface && (
                <div className="flex items-center gap-1.5">
                  <Maximize className="h-4 w-4 text-gold" />
                  <span>{property.surface} m²</span>
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <Bed className="h-4 w-4 text-gold" />
                <span>{property.bedrooms}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Bath className="h-4 w-4 text-gold" />
                <span>{property.bathrooms}</span>
              </div>
            </div>

            <div className="pt-5 flex items-center justify-between">
              <p className="font-display text-xl text-primary">
                {formatPrice(property.price, property.type)}
              </p>
              <span className="text-xs uppercase tracking-widest text-gold font-medium group-hover:translate-x-1 transition-transform">
                Voir →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
