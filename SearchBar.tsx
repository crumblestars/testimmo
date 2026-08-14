import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

export const SearchBar = () => {
  const navigate = useNavigate();
  const [type, setType] = useState<'sale' | 'rent'>('sale');
  const [priceMax, setPriceMax] = useState('');
  const [bedrooms, setBedrooms] = useState('');

  const handleSearch = () => {
    const params = new URLSearchParams();
    params.set('type', type);
    if (priceMax) params.set('priceMax', priceMax);
    if (bedrooms) params.set('bedrooms', bedrooms);
    navigate(`/${type === 'sale' ? 'acheter' : 'louer'}?${params.toString()}`);
  };

  return (
    <section className="relative -mt-20 z-20 container mx-auto px-4 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-lg shadow-2xl p-6 lg:p-8 border border-border/50"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          {/* Type Toggle */}
          <div className="lg:col-span-1">
            <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Type</label>
            <div className="flex bg-stone-100 rounded-md p-1">
              {(['sale', 'rent'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={cn(
                    'flex-1 py-2 px-3 text-sm font-medium rounded transition-all',
                    type === t
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-muted-foreground hover:text-primary'
                  )}
                >
                  {t === 'sale' ? 'Acheter' : 'Louer'}
                </button>
              ))}
            </div>
          </div>

          {/* Prix max */}
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Budget max</label>
            <Input
              type="number"
              placeholder="Prix maximum (MAD)"
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value)}
            />
          </div>

          {/* Chambres */}
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Chambres</label>
            <Select value={bedrooms} onValueChange={setBedrooms}>
              <SelectTrigger>
                <SelectValue placeholder="Indifférent" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1+</SelectItem>
                <SelectItem value="2">2+</SelectItem>
                <SelectItem value="3">3+</SelectItem>
                <SelectItem value="4">4+</SelectItem>
                <SelectItem value="5">5+</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Type de bien */}
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Type</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Tous les types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="villa">Villa</SelectItem>
                <SelectItem value="riad">Riad</SelectItem>
                <SelectItem value="apartment">Appartement</SelectItem>
                <SelectItem value="penthouse">Penthouse</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Bouton */}
          <Button onClick={handleSearch} size="default" className="h-11">
            <Search className="h-4 w-4 mr-2" />
            Rechercher
          </Button>
        </div>
      </motion.div>
    </section>
  );
};
