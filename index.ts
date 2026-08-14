export type PropertyType = 'sale' | 'rent';
export type PropertyStatus = 'available' | 'sold' | 'rented';

export interface Property {
  id: string;
  title: string;
  description: string | null;
  price: number;
  address: string;
  district: string | null;
  surface: number | null;
  bedrooms: number;
  bathrooms: number;
  type: PropertyType;
  status: PropertyStatus;
  availability: boolean;
  featured: boolean;
  images: string[];
  created_by?: string | null;
  created_at: string;
  updated_at: string;
}

export interface PropertyFormData {
  title: string;
  description: string;
  price: number;
  address: string;
  district: string;
  surface: number;
  bedrooms: number;
  bathrooms: number;
  type: PropertyType;
  status: PropertyStatus;
  availability: boolean;
  featured: boolean;
  images: string[];
}
