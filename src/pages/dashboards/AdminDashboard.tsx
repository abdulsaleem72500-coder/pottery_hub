import { Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Users, Package, ShoppingBag, DollarSign, FolderTree, Star, MessageSquare, Trash2, TrendingUp } from 'lucide-react';
import DashboardLayout, { StatCard } from '@/components/DashboardLayout';
import { supabase } from '@/lib/supabase';
import type { Profile, Product, Order, ContactMessage } from '@/types';
import { formatPrice, formatDate } from '@/lib/utils';
import { useToast } from '@/components/Toast';

function AdminOverview() {
  const [stats, setStats] = useState({ users: 0, artisans: 0, products: 0, orders: 0, revenue: 0, messages: 0 });

  useEffect(() => {
    (async () => {
      const [users, artisans, products, orders, msgs] = await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('artisans').select('*', { count: 'exact', head: true }),
        supabase.from('products').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('*'),
        supabase.from('contact_messages').select('*', { count: 'exact', head: true }),
      ]);
      const revenue = (orders.data || []).reduce((sum, o) => sum + Number(o.total), 0);
      setStats({
        users: users.count || 0,
        artisans: artisans.count || 0,
        products: products.count || 0,
        orders: orders.data?.length || 0,
        revenue,
        messages: msgs.count || 0,
      });
    })();
  }, []);

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">Admin Dashboard</h1>
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard icon={Users} label="Total Users" value={stats.users} />
        <StatCard icon={Users} label="Total Artisans" value={stats.artisans} color="sage" />
        <StatCard icon={Package} label="Total Products" value={stats.products} color="clay" />
        <StatCard icon={ShoppingBag} label="Total Orders" value={stats.orders} />
        <StatCard icon={DollarSign} label="Total Revenue" value={formatPrice(stats.revenue)} color="sage" />
        <StatCard icon={MessageSquare} label="Messages" value={stats.messages} color="clay" />
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 font-serif text-xl font-bold text-clay-800">
          <TrendingUp size={20} className="text-terracotta" /> Platform Overview
        </h2>
        <div className="space-y-3">
          {[
            { label: 'User Registration', value: stats.users, max: 100 },
            { label: 'Artisan Signups', value: stats.artisans, max: 50 },
            { label: 'Products Listed', value: stats.products, max: 200 },
            { label: 'Orders Processed', value: stats.orders, max: 100 },
          ].map((item) => (
            <div key={item.label}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="text-clay-600">{item.label}</span>
                <span className="font-semibold text-clay-800">{item.value}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-clay-100">
                <div className="h-full rounded-full bg-terracotta transition-all duration-500" style={{ width: `${Math.min((item.value / item.max) * 100, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ManageUsers() {
  const [users, setUsers] = useState<Profile[]>([]);
  const { notify } = useToast();

  useEffect(() => {
    supabase.from('profiles').select('*').order('created_at', { ascending: false }).then(({ data }) => setUsers(data || []));
  }, []);

  const updateType = async (id: string, userType: string) => {
    await supabase.from('profiles').update({ user_type: userType }).eq('id', id);
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, user_type: userType as any } : u)));
    notify('User role updated');
  };

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">Manage Users</h1>
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-clay-100 bg-clay-50">
            <tr>
              <th className="px-4 py-3 font-semibold text-clay-700">Name</th>
              <th className="px-4 py-3 font-semibold text-clay-700">Email</th>
              <th className="px-4 py-3 font-semibold text-clay-700">Type</th>
              <th className="px-4 py-3 font-semibold text-clay-700">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-clay-50">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-clay-50">
                <td className="px-4 py-3 font-medium text-clay-800">{u.full_name}</td>
                <td className="px-4 py-3 text-clay-600">{u.phone}</td>
                <td className="px-4 py-3">
                  <select
                    value={u.user_type}
                    onChange={(e) => updateType(u.id, e.target.value)}
                    className="rounded-lg border border-clay-200 px-2 py-1 text-xs outline-none focus:border-terracotta"
                  >
                    <option value="customer">Customer</option>
                    <option value="artisan">Artisan</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="px-4 py-3 text-clay-500">{formatDate(u.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <p className="py-8 text-center text-clay-500">No users found.</p>}
      </div>
    </div>
  );
}

function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const { notify } = useToast();

  useEffect(() => {
    supabase.from('products').select('*, category:categories(*), artisan:artisans(*)').order('created_at', { ascending: false }).then(({ data }) => setProducts(data as unknown as Product[] || []));
  }, []);

  const del = async (id: string) => {
    await supabase.from('products').delete().eq('id', id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    notify('Product deleted');
  };

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">Manage Products</h1>
      <div className="space-y-3">
        {products.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
            <img src={p.image_url} alt="" className="h-14 w-14 rounded-lg object-cover" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-clay-800">{p.name}</p>
              <p className="text-sm text-clay-500">{formatPrice(p.price)} - {p.artisan?.name || 'Unknown'}</p>
            </div>
            <span className="text-xs text-clay-400">{p.category?.name}</span>
            <button onClick={() => del(p.id)} className="flex h-10 w-10 items-center justify-center rounded-full text-clay-400 hover:bg-terracotta/10 hover:text-terracotta">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
        {products.length === 0 && <p className="rounded-2xl bg-white p-12 text-center text-clay-500 shadow-sm">No products found.</p>}
      </div>
    </div>
  );
}

function AdminCategories() {
  const [categories, setCategories] = useState<any[]>([]);
  const { notify } = useToast();
  const [form, setForm] = useState({ name: '', description: '', image_url: '', slug: '' });

  useEffect(() => {
    supabase.from('categories').select('*').then(({ data }) => setCategories(data || []));
  }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const { data } = await supabase.from('categories').insert({ ...form, slug }).select('*').single();
    if (data) {
      setCategories((prev) => [...prev, data]);
      notify('Category added');
      setForm({ name: '', description: '', image_url: '', slug: '' });
    }
  };

  const del = async (id: string) => {
    await supabase.from('categories').delete().eq('id', id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
    notify('Category deleted');
  };

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">Manage Categories</h1>
      <form onSubmit={add} className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input required placeholder="Category Name" className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input required placeholder="Image URL" className="input-field" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
          <input required placeholder="Description" className="input-field sm:col-span-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
        <button type="submit" className="btn-primary mt-4">Add Category</button>
      </form>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <div key={c.id} className="rounded-2xl bg-white p-4 shadow-sm">
            <img src={c.image_url} alt="" className="mb-3 h-32 w-full rounded-lg object-cover" />
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-clay-800">{c.name}</h3>
                <p className="text-xs text-clay-500">{c.description}</p>
              </div>
              <button onClick={() => del(c.id)} className="text-clay-400 hover:text-terracotta"><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const { notify } = useToast();

  useEffect(() => {
    supabase.from('orders').select('*, order_items(*)').order('created_at', { ascending: false }).then(({ data }) => setOrders(data || []));
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('orders').update({ status }).eq('id', id);
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    notify('Order status updated');
  };

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">Manage Orders</h1>
      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o.id} className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-clay-100 pb-4">
              <div>
                <p className="font-semibold text-clay-800">Order #{o.id.slice(0, 8)}</p>
                <p className="text-xs text-clay-500">{o.customer_name} - {formatDate(o.created_at)}</p>
              </div>
              <div className="flex items-center gap-3">
                <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)} className="rounded-lg border border-clay-200 px-3 py-1.5 text-sm outline-none focus:border-terracotta">
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <span className="font-serif text-lg font-bold text-terracotta">{formatPrice(o.total)}</span>
              </div>
            </div>
            {o.order_items?.map((item) => (
              <div key={item.id} className="flex justify-between py-1 text-sm">
                <span className="text-clay-700">{item.product_name} x {item.quantity}</span>
                <span className="text-clay-600">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
        ))}
        {orders.length === 0 && <p className="rounded-2xl bg-white p-12 text-center text-clay-500 shadow-sm">No orders found.</p>}
      </div>
    </div>
  );
}

function AdminReviews() {
  const [reviews, setReviews] = useState<any[]>([]);
  const { notify } = useToast();

  useEffect(() => {
    supabase.from('reviews').select('*, product:products(name), profile:profiles(full_name)').order('created_at', { ascending: false }).then(({ data }) => setReviews(data || []));
  }, []);

  const del = async (id: string) => {
    await supabase.from('reviews').delete().eq('id', id);
    setReviews((prev) => prev.filter((r) => r.id !== id));
    notify('Review deleted');
  };

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">Manage Reviews</h1>
      <div className="space-y-4">
        {reviews.map((rev) => (
          <div key={rev.id} className="flex items-start justify-between rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex-1">
              <div className="mb-2 flex items-center gap-3">
                <span className="font-semibold text-clay-800">{rev.product?.name}</span>
                <span className="text-sm text-amber-500">{'★'.repeat(rev.rating)}</span>
              </div>
              <p className="text-sm text-clay-600">{rev.comment}</p>
              <p className="mt-2 text-xs text-clay-400">by {rev.profile?.full_name || 'Anonymous'} - {formatDate(rev.created_at)}</p>
            </div>
            <button onClick={() => del(rev.id)} className="flex h-10 w-10 items-center justify-center rounded-full text-clay-400 hover:bg-terracotta/10 hover:text-terracotta">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
        {reviews.length === 0 && <p className="rounded-2xl bg-white p-12 text-center text-clay-500 shadow-sm">No reviews found.</p>}
      </div>
    </div>
  );
}

function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const { notify } = useToast();

  useEffect(() => {
    supabase.from('contact_messages').select('*').order('created_at', { ascending: false }).then(({ data }) => setMessages(data || []));
  }, []);

  const del = async (id: string) => {
    await supabase.from('contact_messages').delete().eq('id', id);
    setMessages((prev) => prev.filter((m) => m.id !== id));
    notify('Message deleted');
  };

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold text-clay-800">Contact Messages</h1>
      <div className="space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-2 flex items-start justify-between">
              <div>
                <p className="font-semibold text-clay-800">{msg.subject}</p>
                <p className="text-xs text-clay-500">From: {msg.name} ({msg.email}) - {formatDate(msg.created_at)}</p>
              </div>
              <button onClick={() => del(msg.id)} className="text-clay-400 hover:text-terracotta"><Trash2 size={18} /></button>
            </div>
            <p className="text-sm text-clay-600">{msg.message}</p>
            {msg.phone && <p className="mt-2 text-xs text-clay-400">Phone: {msg.phone}</p>}
          </div>
        ))}
        {messages.length === 0 && <p className="rounded-2xl bg-white p-12 text-center text-clay-500 shadow-sm">No messages found.</p>}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <DashboardLayout type="admin">
      <Routes>
        <Route index element={<AdminOverview />} />
        <Route path="users" element={<ManageUsers />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="reviews" element={<AdminReviews />} />
        <Route path="messages" element={<AdminMessages />} />
      </Routes>
    </DashboardLayout>
  );
}
