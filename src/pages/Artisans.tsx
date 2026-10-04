import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Award, ArrowRight } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Artisan, Product } from '@/types';

export default function Artisans() {
  const [artisans, setArtisans] = useState<Artisan[]>([]);
  const [productsByArtisan, setProductsByArtisan] = useState<Record<string, Product[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('artisans').select('*');
      setArtisans(data || []);
      if (data) {
        const map: Record<string, Product[]> = {};
        for (const a of data) {
          const { data: prods } = await supabase
            .from('products')
            .select('*')
            .eq('artisan_id', a.id)
            .limit(3);
          map[a.id] = prods || [];
        }
        setProductsByArtisan(map);
      }
      setLoading(false);
    })();
  }, []);

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Hero */}
      <div className="relative overflow-hidden bg-clay-800 py-20">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/37372057/pexels-photo-37372057.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative container-max px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-4 font-serif text-4xl font-bold text-white sm:text-5xl">Meet the Artisans</h1>
          <p className="mx-auto max-w-2xl text-clay-200">
            The talented craftspeople behind every piece. Each artisan brings years of experience,
            traditional techniques, and a unique artistic vision to their work.
          </p>
        </div>
      </div>

      <div className="container-max px-4 py-12 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-80 animate-pulse rounded-2xl bg-clay-100" />
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {artisans.map((artisan) => (
              <div key={artisan.id} className="grid grid-cols-1 gap-6 overflow-hidden rounded-2xl bg-white p-6 shadow-sm md:grid-cols-[300px_1fr]">
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={artisan.photo_url}
                    alt={artisan.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-clay-800">{artisan.name}</h2>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-clay-500">
                    <span className="flex items-center gap-1"><MapPin size={16} className="text-terracotta" /> {artisan.location}</span>
                    <span className="flex items-center gap-1"><Award size={16} className="text-terracotta" /> {artisan.years_experience} years experience</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-terracotta">{artisan.specialty}</p>
                  <p className="mt-3 leading-relaxed text-clay-600">{artisan.bio}</p>

                  {/* Products by artisan */}
                  {productsByArtisan[artisan.id]?.length > 0 && (
                    <div className="mt-4">
                      <p className="mb-2 text-sm font-semibold text-clay-700">Featured Works:</p>
                      <div className="flex gap-3">
                        {productsByArtisan[artisan.id].map((p) => (
                          <Link
                            key={p.id}
                            to={`/products/${p.id}`}
                            className="h-20 w-20 overflow-hidden rounded-lg transition-transform hover:scale-105"
                          >
                            <img src={p.image_url} alt={p.name} className="h-full w-full object-cover" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
