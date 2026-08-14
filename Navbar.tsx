import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/assets/Logo';
import { cn } from '@/lib/utils';

const navLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/acheter', label: 'Acheter' },
  { to: '/louer', label: 'Louer' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const transparent = isHome && !scrolled;

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          transparent
            ? 'bg-transparent'
            : 'glass shadow-sm border-b border-border/50'
        )}
      >
        <nav className="container mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <Logo className="h-12 w-auto" />
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    cn(
                      'text-sm tracking-wider uppercase font-medium transition-colors relative py-2',
                      isActive
                        ? 'text-gold'
                        : transparent
                        ? 'text-white hover:text-gold-200'
                        : 'text-primary hover:text-gold',
                      "after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-300",
                      isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className={cn(transparent && 'text-white hover:text-gold-200 hover:bg-white/10')}
            >
              <a href="tel:+212601951677">
                <Phone className="h-4 w-4 mr-2" />
                +212 601-951677
              </a>
            </Button>
            <Button
              asChild
              variant={transparent ? 'gold' : 'default'}
              size="sm"
            >
              <Link to="/acheter">Voir les biens</Link>
            </Button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn(
              'lg:hidden p-2 transition-colors',
              transparent ? 'text-white' : 'text-primary'
            )}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden bg-background pt-20"
          >
            <div className="container mx-auto px-4 py-8">
              <ul className="space-y-6">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        cn(
                          'block text-2xl font-display tracking-wide',
                          isActive ? 'text-gold' : 'text-primary'
                        )
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-10 space-y-3"
              >
                <Button asChild className="w-full" size="lg">
                  <Link to="/acheter">Voir les biens à vendre</Link>
                </Button>
                <Button asChild variant="outline" className="w-full" size="lg">
                  <Link to="/louer">Voir les biens à louer</Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
