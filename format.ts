import { PropertyType } from '@/types';

export const formatPrice = (price: number, type: PropertyType): string => {
  const formatted = new Intl.NumberFormat('fr-FR', {
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(price);
  return type === 'rent' ? `${formatted} MAD/mois` : `${formatted} MAD`;
};

export const formatSurface = (surface: number | null): string => {
  if (!surface) return '—';
  return `${surface} m²`;
};

export const getTypeLabel = (type: PropertyType): string => {
  return type === 'sale' ? 'Vente' : 'Location';
};

export const getStatusLabel = (status: string): string => {
  const labels: Record<string, string> = {
    available: 'Disponible',
    sold: 'Vendu',
    rented: 'Loué',
  };
  return labels[status] ?? status;
};
