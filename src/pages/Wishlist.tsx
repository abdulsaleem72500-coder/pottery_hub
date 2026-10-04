import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import type { Product } from '@/types';
import ProductCard from '@/components/ProductCard';

export default function Wishlist() {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    (async () => {
      const { data } = await supabase
        .from('wishlists')
        .select('product:products(*, category:categories(*), artisan:artisans(*))')
        .eq('user_id', user.id);
      setProducts((data?.map((d: any) => d.product) as Product[]) || []);
      setLoading(false);
    })();
  }, [user]);

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-cream pt-20">
        <Heart size={48} className="mb-4 text-clay-300" />
        <p className="mb-4 text-lg text-clay-600">Please login to view your wishlist</p>
        <Link to="/login" className="btn-primary">Login</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="container-max px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-8 font-serif text-3xl font-bold text-clay-800">My Wishlist</h1>
        {loading ? (
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-clay-200 border-t-terracotta" />
        ) : products.length === 0 ? (
          <div className="rounded-2xl bg-white p-16 text-center shadow-sm">
            <Heart size={48} className="mx-auto mb-4 text-clay-300" />
            <p className="mb-4 text-lg text-clay-600">Your wishlist is empty</p>
            <Link to="/products" className="btn-primary">Browse Products <ArrowRight size={18} /></Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} artisanName={p.artisan?.name} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
