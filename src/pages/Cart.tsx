import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { formatPrice } from '@/lib/utils';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-cream pt-20">
        <ShoppingBag size={48} className="mb-4 text-clay-300" />
        <p className="mb-4 text-lg text-clay-600">Please login to view your cart</p>
        <Link to="/login" className="btn-primary">Login</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-cream pt-20">
        <ShoppingBag size={48} className="mb-4 text-clay-300" />
        <p className="mb-4 text-lg text-clay-600">Your cart is empty</p>
        <Link to="/products" className="btn-primary">Browse Products <ArrowRight size={18} /></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="container-max px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-8 font-serif text-3xl font-bold text-clay-800">Shopping Cart</h1>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_350px]">
          {/* Cart Items */}
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.cartId} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm">
                <Link to={`/products/${item.product.id}`} className="shrink-0">
                  <img
                    src={item.product.image_url}
                    alt={item.product.name}
                    className="h-24 w-24 rounded-xl object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between">
                    <div>
                      <Link to={`/products/${item.product.id}`}>
                        <h3 className="font-serif text-lg font-semibold text-clay-800 hover:text-terracotta">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-clay-500">{formatPrice(item.product.price)} each</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.cartId)}
                      className="text-clay-400 transition-colors hover:text-terracotta"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center rounded-full border border-clay-200">
                      <button
                        onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                        className="flex h-8 w-8 items-center justify-center text-clay-600 hover:text-terracotta"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                        className="flex h-8 w-8 items-center justify-center text-clay-600 hover:text-terracotta"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="font-serif text-lg font-bold text-terracotta">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            <Link to="/products" className="inline-flex items-center gap-2 text-sm font-medium text-clay-600 hover:text-terracotta">
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-serif text-xl font-bold text-clay-800">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-clay-600">
                  <span>Subtotal ({items.length} items)</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-clay-600">
                  <span>Shipping</span>
                  <span>{total > 100 ? 'Free' : formatPrice(15)}</span>
                </div>
                <div className="flex justify-between text-clay-600">
                  <span>Tax (5%)</span>
                  <span>{formatPrice(total * 0.05)}</span>
                </div>
                <div className="my-3 border-t border-clay-100" />
                <div className="flex justify-between font-serif text-lg font-bold text-clay-800">
                  <span>Total</span>
                  <span className="text-terracotta">{formatPrice(total + (total > 100 ? 0 : 15) + total * 0.05)}</span>
                </div>
              </div>
              <button
                onClick={() => navigate('/checkout')}
                className="btn-primary mt-6 w-full"
              >
                Proceed to Checkout <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
