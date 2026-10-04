import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, CreditCard, Truck, Wallet } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/Toast';
import { supabase } from '@/lib/supabase';
import { formatPrice } from '@/lib/utils';

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { user, profile } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: profile?.full_name || '',
    email: user?.email || '',
    phone: profile?.phone || '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'cod',
  });

  const shipping = total > 100 ? 0 : 15;
  const tax = total * 0.05;
  const grandTotal = total + shipping + tax;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);

    const shippingAddress = `${form.address}, ${form.city} - ${form.postalCode}`;
    const { data: order, error } = await supabase
      .from('orders')
      .insert({
        user_id: user.id,
        total: grandTotal,
        status: 'pending',
        shipping_address: shippingAddress,
        phone: form.phone,
        payment_method: form.paymentMethod,
        customer_name: form.name,
        customer_email: form.email,
      })
      .select('id')
      .single();

    if (error || !order) {
      notify('Failed to place order. Please try again.', 'error');
      setLoading(false);
      return;
    }

    const orderItems = items.map((item) => ({
      order_id: order.id,
      product_id: item.product.id,
      product_name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
    }));

    const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
    if (itemsError) {
      notify('Order created but items failed to save.', 'error');
    }

    await clearCart();
    notify('Order placed successfully!');
    navigate('/customer-dashboard/orders');
    setLoading(false);
  };

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-cream pt-20">
        <p className="mb-4 text-lg text-clay-600">Please login to checkout</p>
        <Link to="/login" className="btn-primary">Login</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-cream pt-20">
        <p className="mb-4 text-lg text-clay-600">Your cart is empty</p>
        <Link to="/products" className="btn-primary">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="container-max px-4 py-8 sm:px-6 lg:px-8">
        <Link to="/cart" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-clay-600 hover:text-terracotta">
          <ArrowLeft size={16} /> Back to Cart
        </Link>
        <h1 className="mb-8 font-serif text-3xl font-bold text-clay-800">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_400px]">
          {/* Form */}
          <div className="space-y-6">
            {/* Customer Info */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-serif text-xl font-bold text-clay-800">Customer Information</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-clay-700">Full Name *</label>
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-clay-700">Email *</label>
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-clay-700">Phone *</label>
                  <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-serif text-xl font-bold text-clay-800">Delivery Address</h2>
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-clay-700">Street Address *</label>
                  <input type="text" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="input-field" placeholder="123 Main Street" />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-clay-700">City *</label>
                    <input type="text" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input-field" />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-clay-700">Postal Code *</label>
                    <input type="text" required value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} className="input-field" />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-serif text-xl font-bold text-clay-800">Payment Method</h2>
              <div className="space-y-3">
                {[
                  { id: 'cod', label: 'Cash on Delivery', icon: Truck },
                  { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
                  { id: 'wallet', label: 'Digital Wallet', icon: Wallet },
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition-all ${
                      form.paymentMethod === method.id ? 'border-terracotta bg-terracotta/5' : 'border-clay-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={form.paymentMethod === method.id}
                      onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                      className="accent-terracotta"
                    />
                    <method.icon size={20} className="text-clay-600" />
                    <span className="text-sm font-medium text-clay-700">{method.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-serif text-xl font-bold text-clay-800">Order Summary</h2>
              <div className="mb-4 max-h-64 space-y-3 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.cartId} className="flex items-center gap-3">
                    <img src={item.product.image_url} alt="" className="h-14 w-14 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-medium text-clay-800">{item.product.name}</p>
                      <p className="text-xs text-clay-500">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold text-clay-700">{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 border-t border-clay-100 pt-4 text-sm">
                <div className="flex justify-between text-clay-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-clay-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-clay-600">
                  <span>Tax (5%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="my-2 border-t border-clay-100" />
                <div className="flex justify-between font-serif text-lg font-bold text-clay-800">
                  <span>Total</span>
                  <span className="text-terracotta">{formatPrice(grandTotal)}</span>
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary mt-6 w-full disabled:opacity-50">
                {loading ? 'Placing Order...' : 'Place Order'} <CheckCircle size={18} />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
