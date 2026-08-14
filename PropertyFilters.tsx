import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Property } from '@/types';

interface Props {
  properties: Property[];
  onFilter: (filtered: Property[]) => void;
}

export const PropertyFilters = ({ properties, onFilter }: Props) => {
  const [priceMax, setPriceMax] = useState('');
  const [surfaceMin, setSurfaceMin] = useState('');
  const [bedrooms, setBedrooms] = useState('all');
  const [type, setType] = useState('all');

  const applyFilters = () => {
    let filtered = [...properties];
    if (priceMax) filtered = filtered.filter((p) => p.price <= Number(priceMax));
    if (surfaceMin) filtered = filtered.filter((p) => (p.surface ?? 0) >= Number(surfaceMin));
    if (bedrooms !== 'all') filtered = filtered.filter((p) => p.bedrooms >= Number(bedrooms));
    if (type !== 'all') {
      const typeMap: Record<string, string> = {
        villa: 'Villa',
        riad: 'Riad',
        apartment: 'Appartement',
        penthouse: 'Penthouse',
      };
      filtered = filtered.filter((p) => p.title.toLowerCase().includes(typeMap[type].toLowerCase()));
    }
    onFilter(filtered);
  };

  return (
    <div className="bg-white border border-border rounded-lg p-6 mb-10 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <SlidersHorizontal className="h-4 w-4 text-gold" />
        <h3 className="font-display text-lg text-primary">Filtres</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Prix max (MAD)</label>
          <Input
            type="number"
            placeholder="Aucun maximum"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Surface min (m²)</label>
          <Input
            type="number"
            placeholder="Aucune minimum"
            value={surfaceMin}
            onChange={(e) => setSurfaceMin(e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Chambres</label>
          <Select value={bedrooms} onValueChange={setBedrooms}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Indifférent</SelectItem>
              <SelectItem value="1">1+</SelectItem>
              <SelectItem value="2">2+</SelectItem>
              <SelectItem value="3">3+</SelectItem>
              <SelectItem value="4">4+</SelectItem>
              <SelectItem value="5">5+</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Type de bien</label>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les types</SelectItem>
              <SelectItem value="villa">Villa</SelectItem>
              <SelectItem value="riad">Riad</SelectItem>
              <SelectItem value="apartment">Appartement</SelectItem>
              <SelectItem value="penthouse">Penthouse</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <button
        onClick={applyFilters}
        className="mt-5 px-6 py-2.5 bg-primary text-white text-sm rounded-md hover:bg-primary-700 transition-colors"
      >
        Appliquer les filtres
      </button>
    </div>
  );
};
