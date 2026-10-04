import { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Product, Category } from '@/types';
import ProductCard from '@/components/ProductCard';

type SortOption = 'popularity' | 'newest' | 'price-low' | 'price-high' | 'rating';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [sort, setSort] = useState<SortOption>('popularity');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [minRating, setMinRating] = useState(0);
  const selectedCategory = searchParams.get('category') || 'all';

  useEffect(() => {
    (async () => {
      const [{ data: prods }, { data: cats }] = await Promise.all([
        supabase.from('products').select('*, category:categories(*), artisan:artisans(*)'),
        supabase.from('categories').select('*'),
      ]);
      setProducts(prods as unknown as Product[] || []);
      setCategories(cats || []);
      setLoading(false);
    })();
  }, []);

  const filtered = useMemo(() => {
    let result = [...products];
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category?.slug === selectedCategory);
    }
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (minRating > 0) result = result.filter((p) => p.rating >= minRating);
    switch (sort) {
      case 'newest': result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()); break;
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.price); break;
      default: result.sort((a, b) => b.popularity - a.popularity);
    }
    return result;
  }, [products, selectedCategory, priceRange, minRating, sort]);

  const setCategory = (slug: string) => {
    if (slug === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', slug);
    }
    setSearchParams(searchParams);
    setShowFilters(false);
  };

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 font-serif text-lg font-semibold text-clay-800">Categories</h3>
        <div className="space-y-2">
          <button
            onClick={() => setCategory('all')}
            className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
              selectedCategory === 'all' ? 'bg-terracotta text-white' : 'text-clay-600 hover:bg-clay-100'
            }`}
          >
            All Products
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.slug)}
              className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                selectedCategory === cat.slug ? 'bg-terracotta text-white' : 'text-clay-600 hover:bg-clay-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-3 font-serif text-lg font-semibold text-clay-800">Price Range</h3>
        <div className="space-y-2">
          <input
            type="range"
            min={0}
            max={5000}
            step={100}
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, Number(e.target.value)])}
            className="w-full accent-terracotta"
          />
          <div className="flex justify-between text-sm text-clay-600">
            <span>$0</span>
            <span>Up to ${priceRange[1]}</span>
          </div>
        </div>
      </div>
      <div>
        <h3 className="mb-3 font-serif text-lg font-semibold text-clay-800">Minimum Rating</h3>
        <div className="space-y-2">
          {[0, 3, 4, 4.5].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                minRating === r ? 'bg-terracotta text-white' : 'text-clay-600 hover:bg-clay-100'
              }`}
            >
              {r === 0 ? 'All Ratings' : `${r}+ Stars`}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Header */}
      <div className="bg-clay-50 py-12">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-bold text-clay-800 sm:text-4xl">Our Pottery Collection</h1>
          <p className="mt-2 text-clay-500">Discover unique handcrafted pottery from skilled artisans</p>
        </div>
      </div>

      <div className="container-max px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-24 rounded-2xl bg-white p-6 shadow-sm">
              <FilterContent />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="mb-6 flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
              <button
                onClick={() => setShowFilters(true)}
                className="flex items-center gap-2 rounded-lg border border-clay-200 px-4 py-2 text-sm font-medium text-clay-700 lg:hidden"
              >
                <SlidersHorizontal size={16} /> Filters
              </button>
              <p className="text-sm text-clay-500">
                Showing <span className="font-semibold text-clay-800">{filtered.length}</span> products
              </p>
              <div className="flex items-center gap-2">
                <span className="hidden text-sm text-clay-500 sm:block">Sort by:</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="rounded-lg border border-clay-200 bg-white px-3 py-2 text-sm outline-none focus:border-terracotta"
                >
                  <option value="popularity">Popularity</option>
                  <option value="newest">New Arrivals</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="h-80 animate-pulse rounded-2xl bg-clay-100" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-2xl bg-white p-16 text-center shadow-sm">
                <p className="text-lg font-medium text-clay-600">No products found matching your filters.</p>
                <button
                  onClick={() => { setCategory('all'); setPriceRange([0, 5000]); setMinRating(0); }}
                  className="btn-primary mt-4"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    artisanName={product.artisan?.name}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowFilters(false)} />
          <div className="absolute left-0 top-0 h-full w-80 overflow-y-auto bg-cream p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-clay-800">Filters</h2>
              <button onClick={() => setShowFilters(false)} className="text-clay-500">
                <X size={24} />
              </button>
            </div>
            <FilterContent />
          </div>
        </div>
      )}
    </div>
  );
}
