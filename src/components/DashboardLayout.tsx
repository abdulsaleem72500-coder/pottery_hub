import { Link, useLocation, Navigate } from 'react-router-dom';
import { ReactNode } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Home, Package, ShoppingBag, Heart, Settings, LayoutDashboard, Plus, Users, MessageSquare, Star, FolderTree, Boxes, TrendingUp } from 'lucide-react';

interface DashboardLayoutProps {
  children: ReactNode;
  type: 'customer' | 'artisan' | 'admin';
}

export default function DashboardLayout({ children, type }: DashboardLayoutProps) {
  const { user, profile, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream pt-20">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-clay-200 border-t-terracotta" />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  const basePath = type === 'admin' ? '/admin' : type === 'artisan' ? '/artisan-dashboard' : '/customer-dashboard';

  const navItems = type === 'customer' ? [
    { label: 'Overview', path: basePath, icon: LayoutDashboard },
    { label: 'My Orders', path: `${basePath}/orders`, icon: ShoppingBag },
    { label: 'Wishlist', path: '/wishlist', icon: Heart },
    { label: 'Addresses', path: `${basePath}/addresses`, icon: Home },
    { label: 'Reviews', path: `${basePath}/reviews`, icon: Star },
    { label: 'Settings', path: `${basePath}/settings`, icon: Settings },
  ] : type === 'artisan' ? [
    { label: 'Overview', path: basePath, icon: LayoutDashboard },
    { label: 'Products', path: `${basePath}/products`, icon: Package },
    { label: 'Add Product', path: `${basePath}/add-product`, icon: Plus },
    { label: 'Orders', path: `${basePath}/orders`, icon: ShoppingBag },
    { label: 'Reviews', path: `${basePath}/reviews`, icon: Star },
    { label: 'Profile', path: `${basePath}/profile`, icon: Settings },
  ] : [
    { label: 'Overview', path: basePath, icon: LayoutDashboard },
    { label: 'Users', path: `${basePath}/users`, icon: Users },
    { label: 'Products', path: `${basePath}/products`, icon: Package },
    { label: 'Categories', path: `${basePath}/categories`, icon: FolderTree },
    { label: 'Orders', path: `${basePath}/orders`, icon: ShoppingBag },
    { label: 'Reviews', path: `${basePath}/reviews`, icon: Star },
    { label: 'Messages', path: `${basePath}/messages`, icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-clay-50 pt-16">
      <div className="container-max px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="mb-4 flex items-center gap-3 border-b border-clay-100 pb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta text-white">
                  <span className="font-serif text-lg font-bold">
                    {profile?.full_name?.charAt(0) || 'U'}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-clay-800">{profile?.full_name || 'User'}</p>
                  <p className="text-xs capitalize text-clay-500">{profile?.user_type || type}</p>
                </div>
              </div>
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path ||
                    (item.path !== basePath && location.pathname.startsWith(item.path));
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive ? 'bg-terracotta text-white' : 'text-clay-600 hover:bg-clay-100'
                      }`}
                    >
                      <item.icon size={18} />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}

export function StatCard({ icon: Icon, label, value, color = 'terracotta' }: { icon: any; label: string; value: string | number; color?: string }) {
  const colorMap: Record<string, string> = {
    terracotta: 'bg-terracotta/10 text-terracotta',
    sage: 'bg-sage/10 text-sage',
    clay: 'bg-clay-100 text-clay-600',
  };
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl ${colorMap[color]}`}>
        <Icon size={24} />
      </div>
      <p className="font-serif text-2xl font-bold text-clay-800">{value}</p>
      <p className="text-sm text-clay-500">{label}</p>
    </div>
  );
}
