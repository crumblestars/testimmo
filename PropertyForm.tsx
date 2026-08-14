import { useState } from 'react';
import { Plus, Trash2, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { PropertyFormData, Property } from '@/types';
import { propertyService } from '@/services/propertyService';
import { useToast } from '@/hooks/use-toast';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

interface Props {
  property?: Property | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export const PropertyForm = ({ property, onSuccess, onCancel }: Props) => {
  const { success, error } = useToast();
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  const [form, setForm] = useState<PropertyFormData>({
    title: property?.title ?? '',
    description: property?.description ?? '',
    price: property?.price ?? 0,
    address: property?.address ?? '',
    district: property?.district ?? '',
    surface: property?.surface ?? 0,
    bedrooms: property?.bedrooms ?? 0,
    bathrooms: property?.bathrooms ?? 0,
    type: property?.type ?? 'sale',
    status: property?.status ?? 'available',
    availability: property?.availability ?? true,
    featured: property?.featured ?? false,
    images: property?.images ?? [],
  });

  const update = <K extends keyof PropertyFormData>(key: K, value: PropertyFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const addImage = () => {
    if (imageUrl.trim()) {
      update('images', [...form.images, imageUrl.trim()]);
      setImageUrl('');
    }
  };

  const removeImage = (i: number) => {
    update('images', form.images.filter((_, idx) => idx !== i));
  };

  const uploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !isSupabaseConfigured()) {
      error('Upload disponible uniquement avec Supabase configuré');
      return;
    }
    setLoading(true);
    const urls: string[] = [];
    for (const file of Array.from(files)) {
      const ext = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from('property-images')
        .upload(fileName, file);
      if (!uploadError) {
        const { data } = supabase.storage.from('property-images').getPublicUrl(fileName);
        urls.push(data.publicUrl);
      }
    }
    update('images', [...form.images, ...urls]);
    setLoading(false);
    success(`${urls.length} image(s) uploadée(s)`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = property
        ? await propertyService.update(property.id, form)
        : await propertyService.create(form);

      if (result.success) {
        success(property ? 'Bien modifié avec succès' : 'Bien ajouté avec succès');
        onSuccess();
      } else {
        error(result.error ?? 'Une erreur est survenue');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Images */}
      <div className="space-y-3">
        <Label>Photos du bien</Label>
        <div className="flex gap-2">
          <Input
            placeholder="URL de l'image"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          <Button type="button" onClick={addImage} variant="outline">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={uploadImage}
          className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-primary file:text-white hover:file:bg-primary-700"
        />
        {form.images.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mt-3">
            {form.images.map((url, i) => (
              <div key={i} className="relative group aspect-[4/3] rounded overflow-hidden">
                <img src={url} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="title">Titre</Label>
          <Input
            id="title"
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            required
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            rows={4}
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="price">Prix (MAD)</Label>
          <Input
            id="price"
            type="number"
            value={form.price}
            onChange={(e) => update('price', Number(e.target.value))}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="surface">Surface (m²)</Label>
          <Input
            id="surface"
            type="number"
            value={form.surface}
            onChange={(e) => update('surface', Number(e.target.value))}
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="address">Adresse</Label>
          <Input
            id="address"
            value={form.address}
            onChange={(e) => update('address', e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="district">Quartier</Label>
          <Input
            id="district"
            value={form.district}
            onChange={(e) => update('district', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="type">Type</Label>
          <Select value={form.type} onValueChange={(v: any) => update('type', v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="sale">Vente</SelectItem>
              <SelectItem value="rent">Location</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="bedrooms">Chambres</Label>
          <Input
            id="bedrooms"
            type="number"
            value={form.bedrooms}
            onChange={(e) => update('bedrooms', Number(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bathrooms">Salles de bain</Label>
          <Input
            id="bathrooms"
            type="number"
            value={form.bathrooms}
            onChange={(e) => update('bathrooms', Number(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Statut</Label>
          <Select value={form.status} onValueChange={(v: any) => update('status', v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="available">Disponible</SelectItem>
              <SelectItem value="sold">Vendu</SelectItem>
              <SelectItem value="rented">Loué</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="availability" className="text-base">Disponibilité</Label>
            <p className="text-xs text-muted-foreground">Rendre le bien visible sur le site</p>
          </div>
          <Switch
            id="availability"
            checked={form.availability}
            onCheckedChange={(v) => update('availability', v)}
          />
        </div>
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="featured" className="text-base flex items-center gap-2">
              <Star className="h-4 w-4 text-gold" />
              Mettre en vedette
            </Label>
            <p className="text-xs text-muted-foreground">Afficher sur la page d'accueil (max. 4)</p>
          </div>
          <Switch
            id="featured"
            checked={form.featured}
            onCheckedChange={(v) => update('featured', v)}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-6 border-t border-border">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Annuler
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Enregistrement...' : property ? 'Modifier' : 'Ajouter le bien'}
        </Button>
      </div>
    </form>
  );
};
