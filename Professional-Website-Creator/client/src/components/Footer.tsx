import { Link } from "wouter";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black/40 border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-3xl font-bold italic tracking-tighter text-white">
                CLEMAN <span className="text-primary">AUTO</span>
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              Votre partenaire de confiance pour les pièces automobiles et services mécaniques à Franceville et Lastourville.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Navigation</h3>
            <ul className="space-y-2">
              {[
                { label: "Accueil", href: "/" },
                { label: "Produits", href: "/products" },
                { label: "Galerie", href: "/gallery" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-white">Franceville</p>
                  <p className="text-sm">Carrefour de Saint Hilaire</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-white">Lastourville</p>
                  <p className="text-sm">En face Complexe Babala</p>
                </div>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col text-sm">
                  <a href="tel:077166081" className="hover:text-white">07 71 66 081</a>
                  <a href="tel:077806188" className="hover:text-white">07 78 06 188</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Horaires</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex justify-between items-center">
                <span>Lundi - Vendredi</span>
                <span className="text-white">08:00 - 18:00</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Samedi</span>
                <span className="text-white">09:00 - 16:00</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Dimanche</span>
                <span className="text-primary font-medium">Fermé</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-sm text-muted-foreground">
          <p>© {currentYear} CLEMAN AUTO. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
