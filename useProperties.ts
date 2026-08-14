import { useEffect, useState } from 'react';
import { Property } from '@/types';
import { propertyService } from '@/services/propertyService';

export const useProperties = (type?: 'sale' | 'rent') => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const data = type
        ? await propertyService.getByType(type)
        : await propertyService.getAll();
      setProperties(data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des biens');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [type]);

  return { properties, loading, error, refetch: fetchProperties };
};

export const useFeaturedProperties = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const data = await propertyService.getFeatured();
      setProperties(data);
      setLoading(false);
    };
    fetch();
  }, []);

  return { properties, loading, refetch: () => fetch() };
};
