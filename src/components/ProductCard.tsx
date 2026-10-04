import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import type { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import StarRating from './StarRating';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  artisanName?: string;
}

export default function ProductCard({ product, artisanName }: ProductCardProps) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [wishlisted, setWishlisted] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await addToCart(product);
  };

  const toggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return;
    if (wishlisted) {
      await supabase.from('wishlists').delete().eq('user_id', user.id).eq('product_id', product.id);
      setWishlisted(false);
    } else {
      await supabase.from('wishlists').insert({ user_id: user.id, product_id: product.id });
      setWishlisted(true);
    }
  };

  return (
    <div className="card group overflow-hidden">
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-t-2xl bg-clay-50">
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute left-3 top-3 flex gap-2">
            {product.is_new && (
              <span className="rounded-full bg-sage px-3 py-1 text-xs font-semibold text-white">New</span>
            )}
            {product.is_featured && (
              <span className="rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-white">Featured</span>
            )}
          </div>
          <button
            onClick={toggleWishlist}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm transition-all hover:bg-white"
            aria-label="Add to wishlist"
          >
            <Heart
              size={18}
              className={wishlisted ? 'fill-terracotta text-terracotta' : 'text-clay-500'}
            />
          </button>
          <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-gradient-to-t from-black/60 to-transparent p-3 transition-transform duration-300 group-hover:translate-y-0">
            <span className="flex items-center gap-1 text-xs font-medium text-white">
              <Eye size={14} /> View Details
            </span>
          </div>
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/products/${product.id}`}>
          <h3 className="mb-1 truncate font-serif text-lg font-semibold text-clay-800 hover:text-terracotta">
            {product.name}
          </h3>
        </Link>
        <p className="mb-2 line-clamp-2 text-sm text-clay-500">{product.description}</p>
        {artisanName && (
          <p className="mb-2 text-xs font-medium text-clay-400">by {artisanName}</p>
        )}
        <div className="mb-3">
          <StarRating rating={product.rating} showNumber reviewCount={product.review_count} />
        </div>
        <div className="flex items-center justify-between">
          <span className="font-serif text-xl font-bold text-terracotta">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={handleAddToCart}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta text-white transition-all hover:bg-terracotta-dark active:scale-90"
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
