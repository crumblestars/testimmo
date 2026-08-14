import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bed, Bath, Maximize, MapPin, ArrowLeft, MessageCircle, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { Property } from '@/types';
import { propertyService } from '@/services/propertyService';
import { formatPrice, getTypeLabel, getStatusLabel } from '@/utils/format';
import { Button } from '@/components/ui/button';
import { PropertyGallery } from '@/components/properties/PropertyGallery';

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!id) return;
    const fetch = async () => {
      const data = await propertyService.getById(id);
      setProperty(data);
      setLoading(false);
    };
    fetch();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream pt-24">
        <div className="animate-pulse font-display text-primary text-xl">Chargement...</div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream pt-24">
        <p className="font-display text-2xl text-primary mb-4">Bien introuvable</p>
        <Button asChild>
          <Link to="/acheter">Voir nos biens</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-24 bg-cream min-h-screen">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Retour
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Galerie + description */}
          <div className="lg:col-span-2 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <PropertyGallery images={property.images} title={property.title} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="px-3 py-1 text-xs tracking-widest uppercase rounded-full bg-primary text-white">
                  {getTypeLabel(property.type)}
                </span>
                {property.status !== 'available' && (
                  <span className="px-3 py-1 text-xs tracking-widest uppercase rounded-full bg-stone-100 text-primary">
                    {getStatusLabel(property.status)}
                  </span>
                )}
              </div>
              <h1 className="font-display text-3xl md:text-4xl text-primary mb-3 leading-tight">
                {property.title}
              </h1>
              <div className="flex items-center text-muted-foreground mb-6">
                <MapPin className="h-4 w-4 mr-1 text-gold" />
                {property.address}
              </div>
              <p className="text-foreground/80 leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </motion.div>
          </div>

          {/* Sidebar prix + contact */}
          <aside className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="sticky top-28 bg-white border border-border rounded-lg p-6 shadow-lg"
            >
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Prix</p>
              <p className="font-display text-3xl text-primary mb-1">
                {formatPrice(property.price, property.type)}
              </p>
              <div className="divider-gold my-6" />

              <div className="space-y-4 mb-6">
                {property.surface && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Maximize className="h-4 w-4 text-gold" /> Surface
                    </span>
                    <span className="font-medium text-primary">{property.surface} m²</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Bed className="h-4 w-4 text-gold" /> Chambres
                  </span>
                  <span className="font-medium text-primary">{property.bedrooms}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Bath className="h-4 w-4 text-gold" /> Salles de bain
                  </span>
                  <span className="font-medium text-primary">{property.bathrooms}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Type</span>
                  <span className="font-medium text-primary">{getTypeLabel(property.type)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Statut</span>
                  <span className="font-medium text-primary flex items-center gap-1">
                    {property.status === 'available' && <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />}
                    {getStatusLabel(property.status)}
                  </span>
                </div>
              </div>

              <div className="divider-gold mb-6" />

              <p className="text-sm font-display text-primary mb-4">Contacter l'agence</p>
              <div className="space-y-3">
                <Button asChild className="w-full" size="lg">
                  <Link to="/contact">Demander des informations</Link>
                </Button>
                <Button asChild variant="outline" className="w-full" size="lg">
                  <a href="https://wa.me/212672771952" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4 mr-2" /> WhatsApp
                  </a>
                </Button>
                <Button asChild variant="ghost" className="w-full">
                  <a href="tel:+212601951677">
                    <Phone className="h-4 w-4 mr-2" /> +212 601-951677
                  </a>
                </Button>
              </div>
            </motion.div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
