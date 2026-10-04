import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Heart, Users, Package, Globe } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Product, Category, Artisan } from '@/types';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [artisans, setArtisans] = useState<Artisan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [{ data: products }, { data: cats }, { data: arts }] = await Promise.all([
        supabase.from('products').select('*, category:categories(*), artisan:artisans(*)').eq('is_featured', true).limit(8),
        supabase.from('categories').select('*').limit(6),
        supabase.from('artisans').select('*').limit(4),
      ]);
      setFeaturedProducts(products as unknown as Product[] || []);
      setCategories(cats || []);
      setArtisans(arts || []);
      setLoading(false);
    })();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/18882480/pexels-photo-18882480.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920"
            alt="Pottery making"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-clay-900/80 via-clay-900/50 to-transparent" />
        </div>
        <div className="relative container-max flex min-h-[90vh] items-center px-4 pt-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl animate-fade-in-up">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-terracotta/20 px-4 py-2 text-sm font-medium text-terracotta-light ring-1 ring-terracotta/30 backdrop-blur-sm">
              <Sparkles size={16} /> Traditional Craft Meets Modern Design
            </span>
            <h1 className="mb-6 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Preserving Tradition,<br />Shaping the Future<br />of Pottery
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-clay-100">
              A digital platform connecting skilled pottery artisans with modern customers.
              Discover unique handcrafted ceramics, support traditional craftsmanship, and bring
              authentic artistry into your home.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary">
                Explore Pottery <ArrowRight size={18} />
              </Link>
              <Link to="/artisans" className="btn-secondary !border-clay-300/50 !text-white hover:!bg-white/10">
                Meet Our Artisans
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-clay-800 py-12">
        <div className="container-max grid grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: Package, label: 'Products', value: '500+' },
            { icon: Users, label: 'Artisans', value: '120+' },
            { icon: Heart, label: 'Happy Customers', value: '10K+' },
            { icon: Globe, label: 'Countries Reached', value: '25+' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-terracotta/20">
                <stat.icon size={24} className="text-terracotta-light" />
              </div>
              <div className="font-serif text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-clay-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="section-padding">
        <div className="container-max">
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-terracotta">Browse by Category</span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-clay-800 sm:text-4xl">Featured Categories</h2>
            <p className="mx-auto mt-4 max-w-2xl text-clay-500">
              Explore our curated collection of pottery categories, each crafted with traditional techniques and modern aesthetics.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-64 animate-pulse rounded-2xl bg-clay-100" />
              ))
            ) : (
              categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/products?category=${category.slug}`}
                  className="group relative h-64 overflow-hidden rounded-2xl shadow-sm transition-all hover:shadow-xl"
                >
                  <img
                    src={category.image_url}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-clay-900/80 via-clay-900/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="mb-1 font-serif text-xl font-semibold text-white">{category.name}</h3>
                    <p className="mb-3 line-clamp-1 text-sm text-clay-100">{category.description}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-terracotta-light transition-all group-hover:gap-2">
                      Explore <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-clay-50 section-padding">
        <div className="container-max">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-terracotta">Handpicked for You</span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-clay-800 sm:text-4xl">Featured Products</h2>
            </div>
            <Link to="/products" className="hidden items-center gap-1 text-sm font-semibold text-terracotta hover:gap-2 sm:flex">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {loading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-80 animate-pulse rounded-2xl bg-clay-100" />
              ))
            ) : (
              featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  artisanName={product.artisan?.name}
                />
              ))
            )}
          </div>
          <div className="mt-10 text-center sm:hidden">
            <Link to="/products" className="btn-primary">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Artisans Preview */}
      <section className="section-padding">
        <div className="container-max">
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-terracotta">The Hands Behind the Craft</span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-clay-800 sm:text-4xl">Meet Our Artisans</h2>
            <p className="mx-auto mt-4 max-w-2xl text-clay-500">
              Talented craftspeople preserving centuries-old pottery traditions, one piece at a time.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {artisans.map((artisan) => (
              <Link
                key={artisan.id}
                to={`/artisans`}
                className="card group overflow-hidden text-center"
              >
                <div className="relative h-56 overflow-hidden rounded-t-2xl">
                  <img
                    src={artisan.photo_url}
                    alt={artisan.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-clay-800">{artisan.name}</h3>
                  <p className="text-sm text-clay-500">{artisan.location}</p>
                  <p className="mt-2 text-xs font-medium text-terracotta">{artisan.specialty}</p>
                  <p className="mt-2 text-xs text-clay-400">{artisan.years_experience} years of experience</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/artisans" className="btn-outline">Meet All Artisans <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative overflow-hidden bg-clay-800 py-20">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/6693557/pexels-photo-6693557.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative container-max px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 font-serif text-3xl font-bold text-white sm:text-4xl">
            Are You a Pottery Artisan?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-clay-200">
            Join our platform to showcase your craft to customers worldwide. Manage your products,
            track orders, and grow your pottery business with digital tools.
          </p>
          <Link to="/register" className="btn-primary">
            Become an Artisan <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
