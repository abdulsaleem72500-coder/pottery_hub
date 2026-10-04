import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, Search, User, LogOut, LayoutDashboard, Heart } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, profile, signOut } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'Artisans', path: '/artisans' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsOpen(false);
    }
  };

  const dashboardLink = profile?.user_type === 'admin' ? '/admin' : profile?.user_type === 'artisan' ? '/artisan-dashboard' : '/customer-dashboard';

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-cream/95 shadow-md backdrop-blur-sm' : 'bg-cream/80 backdrop-blur-sm'
    }`}>
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta">
              <span className="font-serif text-lg font-bold text-white">P</span>
            </div>
            <div className="hidden sm:block">
              <span className="block font-serif text-lg font-bold leading-tight text-clay-800">Pottery Hub</span>
              <span className="block text-xs text-clay-500">Digital Platform</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'bg-clay-100 text-terracotta'
                    : 'text-clay-700 hover:bg-clay-100 hover:text-terracotta'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Search - desktop */}
            <form onSubmit={handleSearch} className="hidden items-center md:flex">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-clay-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-40 rounded-full border border-clay-200 bg-white py-2 pl-9 pr-4 text-sm outline-none transition-all focus:w-56 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20"
                />
              </div>
            </form>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-clay-700 transition-colors hover:bg-clay-100"
              aria-label="Cart"
            >
              <ShoppingCart size={22} />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-terracotta px-1 text-xs font-bold text-white">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Auth */}
            {user ? (
              <div className="relative hidden md:block">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-clay-100 text-clay-700 transition-colors hover:bg-clay-200"
                >
                  <User size={20} />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-clay-200">
                    <div className="border-b border-clay-100 px-3 py-2">
                      <p className="truncate text-sm font-semibold text-clay-800">{profile?.full_name || 'User'}</p>
                      <p className="truncate text-xs text-clay-500">{user.email}</p>
                    </div>
                    <Link to={dashboardLink} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-clay-700 hover:bg-clay-50">
                      <LayoutDashboard size={16} /> Dashboard
                    </Link>
                    <Link to="/wishlist" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-clay-700 hover:bg-clay-50">
                      <Heart size={16} /> Wishlist
                    </Link>
                    <button
                      onClick={() => { signOut(); navigate('/'); }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-clay-700 hover:bg-clay-50"
                    >
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="hidden md:block">
                <span className="rounded-full px-4 py-2 text-sm font-semibold text-clay-700 hover:text-terracotta">
                  Login
                </span>
              </Link>
            )}

            {/* CTA */}
            <Link to="/products" className="hidden lg:block">
              <span className="btn-primary !py-2 !px-5">Shop Now</span>
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-clay-700 lg:hidden"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="border-t border-clay-200 bg-cream lg:hidden">
          <div className="space-y-1 px-4 py-4">
            <form onSubmit={handleSearch} className="mb-3">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-clay-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, artisans..."
                  className="w-full rounded-full border border-clay-200 bg-white py-2.5 pl-9 pr-4 text-sm outline-none focus:border-terracotta"
                />
              </div>
            </form>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block rounded-xl px-4 py-3 text-sm font-medium ${
                  location.pathname === link.path
                    ? 'bg-clay-100 text-terracotta'
                    : 'text-clay-700 hover:bg-clay-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <>
                <Link to={dashboardLink} className="block rounded-xl px-4 py-3 text-sm font-medium text-clay-700 hover:bg-clay-50">
                  Dashboard
                </Link>
                <Link to="/wishlist" className="block rounded-xl px-4 py-3 text-sm font-medium text-clay-700 hover:bg-clay-50">
                  Wishlist
                </Link>
                <button
                  onClick={() => { signOut(); navigate('/'); }}
                  className="block w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-clay-700 hover:bg-clay-50"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="flex gap-2 pt-2">
                <Link to="/login" className="btn-secondary flex-1 !py-2.5">Login</Link>
                <Link to="/register" className="btn-primary flex-1 !py-2.5">Register</Link>
              </div>
            )}
            <Link to="/products" className="btn-primary mt-2 w-full !py-3">Shop Now</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
