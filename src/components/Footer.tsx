import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-clay-800 text-clay-100">
      <div className="container-max px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta">
                <span className="font-serif text-lg font-bold text-white">P</span>
              </div>
              <div>
                <span className="block font-serif text-lg font-bold text-white">Pottery Hub</span>
                <span className="block text-xs text-clay-300">Digital Platform</span>
              </div>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-clay-300">
              Preserving traditional pottery and connecting artisans with modern customers worldwide.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-clay-700 transition-colors hover:bg-terracotta"
                  aria-label="Social media"
                >
                  <Icon size={16} className="text-clay-100" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Home', path: '/' },
                { label: 'Products', path: '/products' },
                { label: 'Artisans', path: '/artisans' },
                { label: 'About Us', path: '/about' },
                { label: 'Services', path: '/services' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-clay-300 transition-colors hover:text-terracotta">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-white">Categories</h3>
            <ul className="space-y-2 text-sm">
              {['Clay Pots', 'Traditional Pottery', 'Decorative Pottery', 'Kitchenware', 'Ceramic Products', 'Handmade Crafts'].map((cat) => (
                <li key={cat}>
                  <Link to="/products" className="text-clay-300 transition-colors hover:text-terracotta">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-white">Get in Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 text-clay-300">
                <Mail size={16} className="text-terracotta" />
                <span>hello@potteryhub.com</span>
              </li>
              <li className="flex items-center gap-3 text-clay-300">
                <Phone size={16} className="text-terracotta" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-clay-300">
                <MapPin size={16} className="text-terracotta" />
                <span>Khurja, Uttar Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-clay-700 pt-6 text-center text-sm text-clay-400">
          <p>&copy; {new Date().getFullYear()} Pottery Digital Hub. All rights reserved. Crafted with care for artisans everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
