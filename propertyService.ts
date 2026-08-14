import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { Property, PropertyFormData } from '@/types';

// Données de démonstration si Supabase n'est pas configuré
const DEMO_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Villa de Prestige Palmeraie',
    description: 'Magnifique villa d\'architecte nichée au cœur de la Palmeraie, alliant tradition marocaine et design contemporain. Piscine, jardin paysager, vue sur l\'Atlas.',
    price: 8500000,
    address: 'Palmeraie, Marrakech',
    district: 'Palmeraie',
    surface: 650,
    bedrooms: 5,
    bathrooms: 4,
    type: 'sale',
    status: 'available',
    availability: true,
    featured: true,
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Riad Authentique Médina',
    description: 'Riad du XVIIIe entièrement rénové, patio avec fontaine, terrasse panoramique sur la médina et les montagnes.',
    price: 4200000,
    address: 'Médina, Marrakech',
    district: 'Médina',
    surface: 280,
    bedrooms: 4,
    bathrooms: 3,
    type: 'sale',
    status: 'available',
    availability: true,
    featured: true,
    images: ['https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&q=80'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Appartement de Luxe Guéliz',
    description: 'Appartement haut de gamme au cœur du Guéliz, finitions exceptionnelles, terrasse privative avec vue sur l\'Atlas.',
    price: 18000,
    address: 'Guéliz, Marrakech',
    district: 'Guéliz',
    surface: 180,
    bedrooms: 3,
    bathrooms: 2,
    type: 'rent',
    status: 'available',
    availability: true,
    featured: true,
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Villa Contemporaine Hivernage',
    description: 'Villa d\'exception dans le quartier de l\'Hivernage, architecture contemporaine, piscine à débordement, garage double.',
    price: 12000000,
    address: 'Hivernage, Marrakech',
    district: 'Hivernage',
    surface: 820,
    bedrooms: 6,
    bathrooms: 5,
    type: 'sale',
    status: 'available',
    availability: true,
    featured: true,
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Penthouse Panoramique',
    description: 'Penthouse exceptionnel avec vue 360° sur Marrakech, terrasse de 150m², finitions sur-mesure.',
    price: 9500000,
    address: 'Guéliz, Marrakech',
    district: 'Guéliz',
    surface: 320,
    bedrooms: 4,
    bathrooms: 3,
    type: 'sale',
    status: 'available',
    availability: true,
    featured: false,
    images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Riad Moderne avec Piscine',
    description: 'Riad contemporain alliant authenticité et modernité, piscine privée, 4 suites parentales.',
    price: 25000,
    address: 'Médina, Marrakech',
    district: 'Médina',
    surface: 350,
    bedrooms: 4,
    bathrooms: 4,
    type: 'rent',
    status: 'available',
    availability: true,
    featured: false,
    images: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

const TABLE = 'properties';

const MISSING_TABLE_HINT =
  "La table public.properties est absente de votre projet Supabase. " +
  "Exécutez le fichier supabase/schema.sql dans Supabase → SQL Editor, puis réessayez.";

const translateError = (error: { code?: string; message: string }) => {
  if (error.code === 'PGRST205' || /Could not find the table/i.test(error.message)) {
    return MISSING_TABLE_HINT;
  }
  if (error.code === '42501' || /row-level security/i.test(error.message)) {
    return "Permission refusée : reconnectez-vous en tant qu'administrateur.";
  }
  return error.message;
};

/** Convertit le formulaire en ligne conforme au schéma public.properties. */
const toRow = (form: Partial<PropertyFormData>) => {
  const row: Record<string, unknown> = {};
  const text = (v: unknown) => {
    const t = typeof v === 'string' ? v.trim() : v;
    return t === '' ? null : t;
  };

  if (form.title !== undefined) row.title = String(form.title).trim();
  if (form.description !== undefined) row.description = text(form.description);
  if (form.price !== undefined) row.price = Number(form.price) || 0;
  if (form.address !== undefined) row.address = String(form.address).trim();
  if (form.district !== undefined) row.district = text(form.district);
  if (form.surface !== undefined) row.surface = Number(form.surface) > 0 ? Number(form.surface) : null;
  if (form.bedrooms !== undefined) row.bedrooms = Number(form.bedrooms) || 0;
  if (form.bathrooms !== undefined) row.bathrooms = Number(form.bathrooms) || 0;
  if (form.type !== undefined) row.type = form.type;
  if (form.status !== undefined) row.status = form.status;
  if (form.availability !== undefined) row.availability = Boolean(form.availability);
  if (form.featured !== undefined) row.featured = Boolean(form.featured);
  if (form.images !== undefined) row.images = Array.isArray(form.images) ? form.images : [];

  return row;
};

export const propertyService = {
  async getAll(): Promise<Property[]> {
    if (!isSupabaseConfigured()) return DEMO_PROPERTIES;

    const { data, error } = await supabase
      .from(TABLE)
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Erreur chargement des biens :', translateError(error));
      return DEMO_PROPERTIES;
    }
    return (data as Property[]) ?? [];
  },

  async getByType(type: 'sale' | 'rent'): Promise<Property[]> {
    if (!isSupabaseConfigured()) {
      return DEMO_PROPERTIES.filter((p) => p.type === type && p.availability);
    }

    const { data, error } = await supabase
      .from(TABLE)
      .select('*')
      .eq('type', type)
      .eq('availability', true)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Erreur chargement des biens :', translateError(error));
      return DEMO_PROPERTIES.filter((p) => p.type === type && p.availability);
    }
    return (data as Property[]) ?? [];
  },

  async getFeatured(): Promise<Property[]> {
    if (!isSupabaseConfigured()) {
      return DEMO_PROPERTIES.filter((p) => p.featured).slice(0, 4);
    }

    const { data, error } = await supabase
      .from(TABLE)
      .select('*')
      .eq('featured', true)
      .eq('availability', true)
      .order('created_at', { ascending: false })
      .limit(4);

    if (error) {
      console.error('Erreur chargement des biens en vedette :', translateError(error));
      return DEMO_PROPERTIES.filter((p) => p.featured).slice(0, 4);
    }
    return (data as Property[]) ?? [];
  },

  async getById(id: string): Promise<Property | null> {
    if (!isSupabaseConfigured()) {
      return DEMO_PROPERTIES.find((p) => p.id === id) ?? null;
    }

    const { data, error } = await supabase
      .from(TABLE)
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) {
      console.error('Erreur chargement du bien :', translateError(error));
      return DEMO_PROPERTIES.find((p) => p.id === id) ?? null;
    }
    return (data as Property) ?? null;
  },

  async create(
    formData: PropertyFormData,
  ): Promise<{ success: boolean; error?: string; property?: Property }> {
    if (!isSupabaseConfigured()) {
      return { success: false, error: 'Supabase non configuré. Éditez le fichier .env.' };
    }

    // L'insertion exige une session administrateur (policy RLS).
    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData.session?.user?.id ?? null;
    if (!userId) {
      return {
        success: false,
        error: "Session expirée : reconnectez-vous à l'espace administrateur.",
      };
    }

    // Limite de 4 biens en vedette
    if (formData.featured) {
      const { count, error: countError } = await supabase
        .from(TABLE)
        .select('id', { count: 'exact', head: true })
        .eq('featured', true);

      if (countError) return { success: false, error: translateError(countError) };
      if (count !== null && count >= 4) {
        return { success: false, error: 'Vous avez déjà 4 biens en vedette.' };
      }
    }

    const { data, error } = await supabase
      .from(TABLE)
      .insert([{ ...toRow(formData), created_by: userId }])
      .select()
      .single();

    if (error) return { success: false, error: translateError(error) };
    return { success: true, property: data as Property };
  },

  async update(
    id: string,
    formData: Partial<PropertyFormData>,
  ): Promise<{ success: boolean; error?: string }> {
    if (!isSupabaseConfigured()) {
      return { success: false, error: 'Supabase non configuré.' };
    }

    if (formData.featured === true) {
      const { count, error: countError } = await supabase
        .from(TABLE)
        .select('id', { count: 'exact', head: true })
        .eq('featured', true)
        .neq('id', id);

      if (countError) return { success: false, error: translateError(countError) };
      if (count !== null && count >= 4) {
        return { success: false, error: 'Vous avez déjà 4 biens en vedette.' };
      }
    }

    const { error } = await supabase.from(TABLE).update(toRow(formData)).eq('id', id);

    if (error) return { success: false, error: translateError(error) };
    return { success: true };
  },

  async delete(id: string): Promise<{ success: boolean; error?: string }> {
    if (!isSupabaseConfigured()) {
      return { success: false, error: 'Supabase non configuré.' };
    }

    const { error } = await supabase.from(TABLE).delete().eq('id', id);
    if (error) return { success: false, error: translateError(error) };
    return { success: true };
  },
};
