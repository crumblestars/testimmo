import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Building2, LogOut } from 'lucide-react';
import { Logo } from '@/assets/Logo';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';

export const AdminSidebar = () => {
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login');
  };

  const items = [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Tableau de bord' },
    { to: '/admin/dashboard', icon: Building2, label: 'Biens', end: false },
  ];

  return (
    <aside className="w-64 min-h-screen bg-primary text-primary-foreground flex flex-col">
      <div className="p-6 border-b border-primary-700">
        <div className="bg-cream rounded p-3">
          <Logo className="h-16 w-auto" />
        </div>
      </div>

      <nav className="flex-1 p-6 space-y-2">
        {items.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-4 py-3 rounded-md text-sm transition-all',
                isActive
                  ? 'bg-gold text-white'
                  : 'text-stone-100/80 hover:bg-primary-700 hover:text-white'
              )
            }
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-6 border-t border-primary-700">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-md text-sm text-stone-100/80 hover:bg-primary-700 hover:text-white w-full transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Déconnexion
        </button>
      </div>
    </aside>
  );
};
