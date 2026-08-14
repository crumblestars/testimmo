import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Star, Building2, Tag, Home as HomeIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Property, PropertyFormData } from '@/types';
import { propertyService } from '@/services/propertyService';
import { PropertyForm } from '@/components/properties/PropertyForm';
import { useToast } from '@/hooks/use-toast';
import { formatPrice, getTypeLabel } from '@/utils/format';

const AdminDashboard = () => {
  const { success, error } = useToast();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Property | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const fetchAll = async () => {
    setLoading(true);
    const data = await propertyService.getAll();
    setProperties(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const total = properties.length;
  const sales = properties.filter((p) => p.type === 'sale').length;
  const rents = properties.filter((p) => p.type === 'rent').length;

  const handleDelete = async (id: string) => {
    if (!confirm('Confirmer la suppression définitive de ce bien ?')) return;
    const result = await propertyService.delete(id);
    if (result.success) {
      success('Bien supprimé');
      fetchAll();
    } else {
      error(result.error ?? 'Erreur');
    }
  };

  const togglePublish = async (property: Property) => {
    const result = await propertyService.update(property.id, { availability: !property.availability });
    if (result.success) {
      success(property.availability ? 'Bien dépublié' : 'Bien publié');
      fetchAll();
    } else {
      error(result.error ?? 'Erreur');
    }
  };

  const toggleFeatured = async (property: Property) => {
    const result = await propertyService.update(property.id, { featured: !property.featured });
    if (result.success) {
      success(property.featured ? 'Retiré des vedettes' : 'Mis en vedette');
      fetchAll();
    } else {
      error(result.error ?? 'Erreur');
    }
  };

  const stats = [
    { icon: Building2, label: 'Total des biens', value: total, color: 'text-primary' },
    { icon: Tag, label: 'Biens en vente', value: sales, color: 'text-gold' },
    { icon: HomeIcon, label: 'Biens en location', value: rents, color: 'text-primary' },
  ];

  return (
    <div className="p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <div>
            <h1 className="font-display text-3xl text-primary">Tableau de bord</h1>
            <p className="text-sm text-muted-foreground mt-1">Gérez vos biens immobiliers</p>
          </div>
          <Button onClick={() => { setEditing(null); setDialogOpen(true); }}>
            <Plus className="h-4 w-4 mr-2" /> Ajouter un bien
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-lg border border-border/50"
            >
              <div className="flex items-center justify-between mb-3">
                <stat.icon className={`h-6 w-6 ${stat.color}`} strokeWidth={1.5} />
                <span className={`font-display text-4xl ${stat.color}`}>{stat.value}</span>
              </div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Table des biens */}
        <div className="bg-white rounded-lg border border-border/50 overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="font-display text-xl text-primary">Liste des biens</h2>
          </div>

          {loading ? (
            <div className="p-12 text-center text-muted-foreground">Chargement...</div>
          ) : properties.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-muted-foreground mb-4">Aucun bien enregistré</p>
              <Button onClick={() => { setEditing(null); setDialogOpen(true); }}>
                Ajouter le premier bien
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-stone-50 border-b border-border">
                  <tr className="text-left text-xs uppercase tracking-widest text-muted-foreground">
                    <th className="px-6 py-4">Bien</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Prix</th>
                    <th className="px-6 py-4">Statut</th>
                    <th className="px-6 py-4">Vedette</th>
                    <th className="px-6 py-4">Publié</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {properties.map((p) => (
                    <tr key={p.id} className="hover:bg-stone-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.images?.[0] ?? 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=200&q=80'}
                            alt=""
                            className="w-14 h-14 object-cover rounded"
                          />
                          <div>
                            <p className="font-medium text-primary text-sm">{p.title}</p>
                            <p className="text-xs text-muted-foreground">{p.district}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={p.type === 'sale' ? 'default' : 'gold'}>
                          {getTypeLabel(p.type)}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-primary font-medium">
                        {formatPrice(p.price, p.type)}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {p.status === 'available' ? 'Disponible' : p.status === 'sold' ? 'Vendu' : 'Loué'}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => toggleFeatured(p)}
                          className={`p-1.5 rounded ${p.featured ? 'text-gold' : 'text-stone-300'}`}
                        >
                          <Star className={`h-4 w-4 ${p.featured ? 'fill-gold' : ''}`} />
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <Switch
                          checked={p.availability}
                          onCheckedChange={() => togglePublish(p)}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => { setEditing(p); setDialogOpen(true); }}
                            className="p-2 hover:bg-stone-100 rounded text-primary"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(p.id)}
                            className="p-2 hover:bg-red-50 rounded text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Dialog d'ajout / modification */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>
              {editing ? 'Modifier le bien' : 'Ajouter un nouveau bien'}
            </DialogTitle>
          </DialogHeader>
          <PropertyForm
            property={editing}
            onSuccess={() => { setDialogOpen(false); fetchAll(); }}
            onCancel={() => setDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;
