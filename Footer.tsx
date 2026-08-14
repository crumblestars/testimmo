import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { Logo } from '@/assets/Logo';
import { Separator } from '@/components/ui/separator';

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="bg-cream rounded-md p-4 inline-block">
              <Logo className="h-20 w-auto" />
            </div>
            <p className="text-sm text-stone-100/80 leading-relaxed max-w-xs">
              Votre partenaire immobilier de prestige à Marrakech. Expertise, élégance et confiance.
            </p>
          </div>

          <div>
            <h4 className="font-display text-gold text-sm tracking-widest uppercase mb-6">Navigation</h4>
            <ul className="space-y-3 text-sm">
              {[
                { to: '/', label: 'Accueil' },
                { to: '/acheter', label: 'Acheter' },
                { to: '/louer', label: 'Louer' },
                { to: '/a-propos', label: 'À propos' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-gold text-sm tracking-widest uppercase mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-stone-100/80">
              <li>Vente de biens</li>
              <li>Location</li>
              <li>Gestion de patrimoine</li>
              <li>Conseil immobilier</li>
              <li>Estimation gratuite</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-gold text-sm tracking-widest uppercase mb-6">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-1 text-gold flex-shrink-0" />
                <span>Avenue Mohammed V<br />40000 Marrakech, Maroc</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold flex-shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+212601951677" className="hover:text-gold">+212 601-951677</a>
                  <a href="tel:+212672771952" className="hover:text-gold">+212 672-771952</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold flex-shrink-0" />
                <a href="mailto:amanouz.info@gmail.com" className="hover:text-gold">amanouz.info@gmail.com</a>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a
                href="https://wa.me/212672771952"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex items-center gap-2 text-sm hover:text-gold transition-colors"
              >
                <MessageCircle size={18} /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-stone-100/10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-100/60">
          <p>© {new Date().getFullYear()} Amanouz Groupement Marrakech. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold">Mentions légales</a>
            <a href="#" className="hover:text-gold">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
