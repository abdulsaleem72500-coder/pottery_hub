import { Routes, Route, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Package, ShoppingBag, Star, Plus, Trash2, Edit, DollarSign, TrendingUp } from 'lucide-react';
import DashboardLayout, { StatCard } from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import type { Product, Order, Artisan } from '@/types';
import { formatPrice, formatDate } from '@/lib/utils';
import { useToast } from '@/components/Toast';

function Overview() {
  const { user, profile } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [artisan, setArtisan] = useState<Artisan | null>(null);
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data: art } = await supabase.from('artisans').select('*').eq('profile_id', user.id).maybeSingle();
      setArtisan(art as Artisan | null);
      if (art) {
        const [prodRes, revRes] = await Promise.all([
          supabase.from('products').select('*').eq('artisan_id', art.id),
          supabase.from('reviews').select('*, product:products!inner(artisan_id)').eq('product.artisan_id', art.id),
        ]);
        setProducts(prodRes.data || []);
        setReviews(revRes.data || []);
      }
    })();
  }, [user]);

  const totalSales = products.reduce((sum, p) => sum + p.popularity * p.price * 0.01, 0);

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">Artisan Dashboard</h1>
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Package} label="Total Products" value={products.length} />
        <StatCard icon={ShoppingBag} label="Total Reviews" value={reviews.length} color="sage" />
        <StatCard icon={DollarSign} label="Est. Revenue" value={formatPrice(totalSales)} color="sage" />
        <StatCard icon={Star} label="Avg Rating" value={(products.reduce((s, p) => s + p.rating, 0) / (products.length || 1)).toFixed(1)} color="clay" />
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-clay-800">Your Products</h2>
          <Link to="/artisan-dashboard/add-product" className="btn-primary !py-2">
            <Plus size={18} /> Add Product
          </Link>
        </div>
        {products.length === 0 ? (
          <p className="py-8 text-center text-clay-500">No products yet. Start adding your creations!</p>
        ) : (
          <div className="space-y-3">
            {products.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center gap-4 rounded-xl border border-clay-100 p-3">
                <img src={p.image_url} alt="" className="h-14 w-14 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="font-semibold text-clay-800">{p.name}</p>
                  <p className="text-xs text-clay-500">{formatPrice(p.price)} - {p.stock} in stock</p>
                </div>
                <span className="text-sm text-amber-500">{'★'.repeat(Math.round(p.rating))}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ManageProducts() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [artisan, setArtisan] = useState<Artisan | null>(null);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data: art } = await supabase.from('artisans').select('*').eq('profile_id', user.id).maybeSingle();
      setArtisan(art as Artisan | null);
      if (art) {
        const { data } = await supabase.from('products').select('*').eq('artisan_id', art.id);
        setProducts(data || []);
      }
    })();
  }, [user]);

  const deleteProduct = async (id: string) => {
    await supabase.from('products').delete().eq('id', id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    notify('Product deleted');
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-serif text-2xl font-bold text-clay-800">Manage Products</h1>
        <Link to="/artisan-dashboard/add-product" className="btn-primary !py-2"><Plus size={18} /> Add Product</Link>
      </div>
      {products.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
          <Package size={40} className="mx-auto mb-4 text-clay-300" />
          <p className="mb-4 text-clay-500">No products yet.</p>
          <Link to="/artisan-dashboard/add-product" className="btn-primary">Add Your First Product</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {products.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
              <img src={p.image_url} alt="" className="h-16 w-16 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-clay-800">{p.name}</p>
                <p className="text-sm text-clay-500">{formatPrice(p.price)} - Stock: {p.stock}</p>
              </div>
              <span className="text-sm text-amber-500">{'★'.repeat(Math.round(p.rating))} ({p.review_count})</span>
              <button onClick={() => deleteProduct(p.id)} className="flex h-10 w-10 items-center justify-center rounded-full text-clay-400 hover:bg-terracotta/10 hover:text-terracotta">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AddProduct() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [categories, setCategories] = useState<any[]>([]);
  const [artisan, setArtisan] = useState<Artisan | null>(null);
  const [form, setForm] = useState({ name: '', description: '', price: 0, image_url: '', category_id: '', stock: 100, materials: '', dimensions: '' });

  useEffect(() => {
    supabase.from('categories').select('*').then(({ data }) => setCategories(data || []));
    if (user) {
      supabase.from('artisans').select('*').eq('profile_id', user.id).maybeSingle().then(({ data }) => setArtisan(data as Artisan | null));
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artisan) { notify('Artisan profile not found', 'error'); return; }
    const { error } = await supabase.from('products').insert({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      artisan_id: artisan.id,
      category_id: form.category_id || null,
      gallery: form.image_url ? [form.image_url] : [],
    });
    if (error) { notify(error.message, 'error'); return; }
    notify('Product added successfully');
    setForm({ name: '', description: '', price: 0, image_url: '', category_id: '', stock: 100, materials: '', dimensions: '' });
  };

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">Add New Product</h1>
      <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-clay-700">Product Name *</label>
            <input required className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-clay-700">Description *</label>
            <textarea required className="input-field min-h-[100px] resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-clay-700">Price ($) *</label>
            <input type="number" required min={0} className="input-field" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-clay-700">Stock *</label>
            <input type="number" required min={0} className="input-field" value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-clay-700">Category</label>
            <select className="input-field" value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}>
              <option value="">Select Category</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-clay-700">Materials</label>
            <input className="input-field" value={form.materials} onChange={(e) => setForm({ ...form, materials: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-clay-700">Dimensions</label>
            <input className="input-field" value={form.dimensions} onChange={(e) => setForm({ ...form, dimensions: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-clay-700">Image URL *</label>
            <input required className="input-field" placeholder="https://..." value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
            {form.image_url && <img src={form.image_url} alt="Preview" className="mt-2 h-32 w-32 rounded-lg object-cover" />}
          </div>
        </div>
        <button type="submit" className="btn-primary mt-4">Add Product</button>
      </form>
    </div>
  );
}

function ArtisanOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [artisan, setArtisan] = useState<Artisan | null>(null);

  useEffect(() => {
    if (!user) return;
    supabase.from('artisans').select('*').eq('profile_id', user.id).maybeSingle().then(({ data }) => {
      setArtisan(data as Artisan | null);
      if (data) {
        supabase.from('products').select('id, name').eq('artisan_id', data.id).then(({ data: prods }) => {
          if (prods && prods.length > 0) {
            const productIds = prods.map(p => p.id);
            supabase.from('order_items').select('*, order:orders(*)').in('product_id', productIds)
              .then(({ data: items }) => setOrders(items || []));
          }
        });
      }
    });
  }, [user]);

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">Customer Orders</h1>
      {orders.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
          <ShoppingBag size={40} className="mx-auto mb-4 text-clay-300" />
          <p className="text-clay-500">No orders for your products yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((item) => (
            <div key={item.id} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-clay-800">{item.product_name}</p>
                  <p className="text-sm text-clay-500">Qty: {item.quantity} - {formatPrice(item.price * item.quantity)}</p>
                  <p className="text-xs text-clay-400">{formatDate(item.order?.created_at)}</p>
                </div>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700 capitalize">
                  {item.order?.status || 'pending'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ArtisanReviews() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<any[]>([]);
  const [artisan, setArtisan] = useState<Artisan | null>(null);

  useEffect(() => {
    if (!user) return;
    supabase.from('artisans').select('*').eq('profile_id', user.id).maybeSingle().then(({ data }) => {
      setArtisan(data as Artisan | null);
      if (data) {
        supabase.from('products').select('id').eq('artisan_id', data.id).then(({ data: prods }) => {
          if (prods && prods.length > 0) {
            supabase.from('reviews').select('*, product:products(name), profile:profiles(full_name)').in('product_id', prods.map(p => p.id))
              .order('created_at', { ascending: false }).then(({ data: revs }) => setReviews(revs || []));
          }
        });
      }
    });
  }, [user]);

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">Customer Reviews</h1>
      {reviews.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
          <Star size={40} className="mx-auto mb-4 text-clay-300" />
          <p className="text-clay-500">No reviews yet for your products.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((rev) => (
            <div key={rev.id} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-clay-800">{rev.product?.name}</p>
                  <p className="text-xs text-clay-500">by {rev.profile?.full_name || 'Anonymous'}</p>
                </div>
                <span className="text-sm text-amber-500">{'★'.repeat(rev.rating)}</span>
              </div>
              <p className="text-sm text-clay-600">{rev.comment}</p>
              <p className="mt-2 text-xs text-clay-400">{formatDate(rev.created_at)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ArtisanProfile() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [artisan, setArtisan] = useState<Artisan | null>(null);
  const [form, setForm] = useState({ name: '', location: '', years_experience: 0, specialty: '', bio: '', photo_url: '' });

  useEffect(() => {
    if (!user) return;
    supabase.from('artisans').select('*').eq('profile_id', user.id).maybeSingle().then(({ data }) => {
      const a = data as Artisan | null;
      setArtisan(a);
      if (a) setForm({ name: a.name, location: a.location, years_experience: a.years_experience, specialty: a.specialty, bio: a.bio, photo_url: a.photo_url });
    });
  }, [user]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artisan) return;
    const { error } = await supabase.from('artisans').update(form).eq('id', artisan.id);
    if (error) { notify('Failed to update', 'error'); return; }
    notify('Profile updated');
  };

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">Artisan Profile</h1>
      <form onSubmit={save} className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div><label className="mb-1 block text-sm font-medium text-clay-700">Name</label><input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="mb-1 block text-sm font-medium text-clay-700">Location</label><input className="input-field" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
          <div><label className="mb-1 block text-sm font-medium text-clay-700">Years of Experience</label><input type="number" className="input-field" value={form.years_experience} onChange={(e) => setForm({ ...form, years_experience: Number(e.target.value) })} /></div>
          <div><label className="mb-1 block text-sm font-medium text-clay-700">Specialty</label><input className="input-field" value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })} /></div>
          <div className="sm:col-span-2"><label className="mb-1 block text-sm font-medium text-clay-700">Bio</label><textarea className="input-field min-h-[100px] resize-none" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} /></div>
          <div className="sm:col-span-2"><label className="mb-1 block text-sm font-medium text-clay-700">Photo URL</label><input className="input-field" value={form.photo_url} onChange={(e) => setForm({ ...form, photo_url: e.target.value })} /></div>
        </div>
        <button type="submit" className="btn-primary mt-4">Save Profile</button>
      </form>
    </div>
  );
}

export default function ArtisanDashboard() {
  return (
    <DashboardLayout type="artisan">
      <Routes>
        <Route index element={<Overview />} />
        <Route path="products" element={<ManageProducts />} />
        <Route path="add-product" element={<AddProduct />} />
        <Route path="orders" element={<ArtisanOrders />} />
        <Route path="reviews" element={<ArtisanReviews />} />
        <Route path="profile" element={<ArtisanProfile />} />
      </Routes>
    </DashboardLayout>
  );
}
