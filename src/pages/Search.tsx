import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon, Package, Users } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Product, Artisan, Category } from '@/types';
import ProductCard from '@/components/ProductCard';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [products, setProducts] = useState<Product[]>([]);
  const [artisans, setArtisans] = useState<Artisan[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'products' | 'artisans' | 'categories'>('products');

  useEffect(() => {
    if (!query) {
      setLoading(false);
      return;
    }
    (async () => {
      setLoading(true);
      const searchTerm = `%${query}%`;
      const [{ data: prods }, { data: arts }, { data: cats }] = await Promise.all([
        supabase.from('products').select('*, category:categories(*), artisan:artians(*)').ilike('name', searchTerm),
        supabase.from('artisans').select('*').ilike('name', searchTerm),
        supabase.from('categories').select('*').ilike('name', searchTerm),
      ]);
      setProducts(prods as unknown as Product[] || []);
      setArtisans(arts || []);
      setCategories(cats || []);
      setLoading(false);
    })();
  }, [query]);

  const hasResults = products.length > 0 || artisans.length > 0 || categories.length > 0;

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="container-max px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center gap-3">
          <SearchIcon size={24} className="text-clay-400" />
          <h1 className="font-serif text-2xl font-bold text-clay-800">
            Search results for "{query}"
          </h1>
        </div>

        {!query ? (
          <div className="rounded-2xl bg-white p-16 text-center shadow-sm">
            <SearchIcon size={48} className="mx-auto mb-4 text-clay-300" />
            <p className="text-lg text-clay-600">Enter a search term in the search bar above.</p>
          </div>
        ) : loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-clay-200 border-t-terracotta" />
          </div>
        ) : !hasResults ? (
          <div className="rounded-2xl bg-white p-16 text-center shadow-sm">
            <p className="text-lg text-clay-600">No results found for "{query}".</p>
            <Link to="/products" className="btn-primary mt-4">Browse All Products</Link>
          </div>
        ) : (
          <>
            {/* Tabs */}
            <div className="mb-6 flex gap-2 border-b border-clay-200">
              {[
                { id: 'products', label: `Products (${products.length})` },
                { id: 'artisans', label: `Artisans (${artisans.length})` },
                { id: 'categories', label: `Categories (${categories.length})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`relative px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab.id ? 'text-terracotta' : 'text-clay-500 hover:text-clay-700'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-terracotta" />
                  )}
                </button>
              ))}
            </div>

            {/* Results */}
            {activeTab === 'products' && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} artisanName={p.artisan?.name} />
                ))}
              </div>
            )}
            {activeTab === 'artisans' && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {artisans.map((a) => (
                  <Link key={a.id} to="/artisans" className="card flex items-center gap-4 p-4">
                    <img src={a.photo_url} alt={a.name} className="h-16 w-16 rounded-full object-cover" />
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-clay-800">{a.name}</h3>
                      <p className="text-sm text-clay-500">{a.specialty}</p>
                      <p className="text-xs text-clay-400">{a.location}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
            {activeTab === 'categories' && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((c) => (
                  <Link key={c.id} to={`/products?category=${c.slug}`} className="card group h-48 overflow-hidden">
                    <img src={c.image_url} alt={c.name} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-clay-900/70 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <h3 className="font-serif text-lg font-semibold text-white">{c.name}</h3>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
