import { Routes, Route, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Package, ShoppingBag, Heart, Star, Home as HomeIcon, Settings, Plus, Trash2 } from 'lucide-react';
import DashboardLayout, { StatCard } from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import type { Order, Address, Review } from '@/types';
import { formatPrice, formatDate } from '@/lib/utils';
import { useToast } from '@/components/Toast';

function Overview() {
  const { user, profile } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [{ data: ords }, { count: wc }, { count: rc }] = await Promise.all([
        supabase.from('orders').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(5),
        supabase.from('wishlists').select('*', { count: 'exact', head: true }).eq('user_id', user.id),
        supabase.from('reviews').select('*', { count: 'exact', head: true }).eq('user_id', user.id),
      ]);
      setOrders(ords || []);
      setWishlistCount(wc || 0);
      setReviewCount(rc || 0);
    })();
  }, [user]);

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">
        Welcome back, {profile?.full_name?.split(' ')[0] || 'User'}!
      </h1>
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={ShoppingBag} label="Total Orders" value={orders.length} />
        <StatCard icon={Heart} label="Wishlist Items" value={wishlistCount} color="sage" />
        <StatCard icon={Star} label="Reviews Written" value={reviewCount} color="clay" />
        <StatCard icon={Package} label="Member Since" value={formatDate(profile?.created_at || new Date().toISOString())} color="sage" />
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-serif text-xl font-bold text-clay-800">Recent Orders</h2>
        {orders.length === 0 ? (
          <p className="py-8 text-center text-clay-500">No orders yet. <Link to="/products" className="text-terracotta hover:underline">Start shopping</Link></p>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <div key={order.id} className="flex items-center justify-between rounded-xl border border-clay-100 p-4">
                <div>
                  <p className="font-semibold text-clay-800">Order #{order.id.slice(0, 8)}</p>
                  <p className="text-xs text-clay-500">{formatDate(order.created_at)}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                    order.status === 'delivered' ? 'bg-sage/10 text-sage' :
                    order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>{order.status}</span>
                  <span className="font-semibold text-clay-800">{formatPrice(order.total)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!user) return;
    supabase.from('orders').select('*, order_items(*)').eq('user_id', user.id).order('created_at', { ascending: false })
      .then(({ data }) => setOrders(data || []));
  }, [user]);

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">My Orders</h1>
      {orders.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
          <p className="mb-4 text-clay-500">You haven't placed any orders yet.</p>
          <Link to="/products" className="btn-primary">Browse Products</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-clay-100 pb-4">
                <div>
                  <p className="font-semibold text-clay-800">Order #{order.id.slice(0, 8)}</p>
                  <p className="text-xs text-clay-500">{formatDate(order.created_at)}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                    order.status === 'delivered' ? 'bg-sage/10 text-sage' :
                    order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>{order.status}</span>
                  <span className="font-serif text-lg font-bold text-terracotta">{formatPrice(order.total)}</span>
                </div>
              </div>
              {order.order_items?.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2 text-sm">
                  <span className="text-clay-700">{item.product_name} x {item.quantity}</span>
                  <span className="text-clay-600">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Addresses() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ label: 'Home', recipient: '', street: '', city: '', postal_code: '', phone: '' });

  useEffect(() => {
    if (!user) return;
    supabase.from('addresses').select('*').eq('user_id', user.id).then(({ data }) => setAddresses(data || []));
  }, [user]);

  const addAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const { data } = await supabase.from('addresses').insert({ ...form, user_id: user.id }).select('*').single();
    if (data) {
      setAddresses((prev) => [...prev, data]);
      notify('Address added');
      setShowForm(false);
      setForm({ label: 'Home', recipient: '', street: '', city: '', postal_code: '', phone: '' });
    }
  };

  const deleteAddress = async (id: string) => {
    await supabase.from('addresses').delete().eq('id', id);
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    notify('Address removed');
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-serif text-2xl font-bold text-clay-800">Saved Addresses</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary !py-2">
          <Plus size={18} /> Add Address
        </button>
      </div>
      {showForm && (
        <form onSubmit={addAddress} className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input required placeholder="Label (Home, Work...)" className="input-field" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} />
            <input required placeholder="Recipient Name" className="input-field" value={form.recipient} onChange={(e) => setForm({ ...form, recipient: e.target.value })} />
            <input required placeholder="Street Address" className="input-field sm:col-span-2" value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} />
            <input required placeholder="City" className="input-field" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            <input required placeholder="Postal Code" className="input-field" value={form.postal_code} onChange={(e) => setForm({ ...form, postal_code: e.target.value })} />
            <input required placeholder="Phone" className="input-field sm:col-span-2" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <button type="submit" className="btn-primary mt-4">Save Address</button>
        </form>
      )}
      {addresses.length === 0 && !showForm ? (
        <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
          <HomeIcon size={40} className="mx-auto mb-4 text-clay-300" />
          <p className="text-clay-500">No saved addresses yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {addresses.map((addr) => (
            <div key={addr.id} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <span className="rounded-full bg-clay-100 px-3 py-1 text-xs font-medium text-clay-600">{addr.label}</span>
                <button onClick={() => deleteAddress(addr.id)} className="text-clay-400 hover:text-terracotta"><Trash2 size={16} /></button>
              </div>
              <p className="font-semibold text-clay-800">{addr.recipient}</p>
              <p className="text-sm text-clay-500">{addr.street}</p>
              <p className="text-sm text-clay-500">{addr.city} - {addr.postal_code}</p>
              <p className="text-sm text-clay-500">{addr.phone}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Reviews() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<(Review & { product?: any })[]>([]);

  useEffect(() => {
    if (!user) return;
    supabase.from('reviews').select('*, product:products(*)').eq('user_id', user.id).order('created_at', { ascending: false })
      .then(({ data }) => setReviews((data as any) || []));
  }, [user]);

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">My Reviews</h1>
      {reviews.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
          <Star size={40} className="mx-auto mb-4 text-clay-300" />
          <p className="text-clay-500">You haven't written any reviews yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((rev) => (
            <div key={rev.id} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <Link to={`/products/${rev.product_id}`} className="font-semibold text-clay-800 hover:text-terracotta">
                  {rev.product?.name || 'Product'}
                </Link>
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

function SettingsPage() {
  const { user, profile, refreshProfile } = useAuth();
  const { notify } = useToast();
  const [form, setForm] = useState({ full_name: profile?.full_name || '', phone: profile?.phone || '', location: profile?.location || '', bio: profile?.bio || '' });

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const { error } = await supabase.from('profiles').update(form).eq('id', user.id);
    if (error) { notify('Failed to update profile', 'error'); return; }
    await refreshProfile();
    notify('Profile updated successfully');
  };

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">Account Settings</h1>
      <form onSubmit={save} className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-clay-700">Full Name</label>
            <input className="input-field" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-clay-700">Phone</label>
            <input className="input-field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-clay-700">Location</label>
            <input className="input-field" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-clay-700">Bio</label>
            <textarea className="input-field min-h-[100px] resize-none" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          </div>
        </div>
        <button type="submit" className="btn-primary mt-4">Save Changes</button>
      </form>
    </div>
  );
}

export default function CustomerDashboard() {
  return (
    <DashboardLayout type="customer">
      <Routes>
        <Route index element={<Overview />} />
        <Route path="orders" element={<Orders />} />
        <Route path="addresses" element={<Addresses />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="settings" element={<SettingsPage />} />
      </Routes>
    </DashboardLayout>
  );
}
