import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, ShoppingCart, Minus, Plus, Star, Check, Truck, Shield } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Product, Review, Profile } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/Toast';
import StarRating from '@/components/StarRating';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { notify } = useToast();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<(Review & { profile?: Profile })[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data } = await supabase
        .from('products')
        .select('*, category:categories(*), artisan:artisans(*)')
        .eq('id', id)
        .maybeSingle();
      setProduct(data as unknown as Product);

      const { data: revData } = await supabase
        .from('reviews')
        .select('*, profile:profiles(*)')
        .eq('product_id', id)
        .order('created_at', { ascending: false });
      setReviews((revData as any) || []);

      if (user) {
        const { data: wish } = await supabase
          .from('wishlists')
          .select('id')
          .eq('user_id', user.id)
          .eq('product_id', id)
          .maybeSingle();
        setWishlisted(!!wish);
      }
      setLoading(false);
    })();
  }, [id, user]);

  const gallery = product?.gallery?.length ? product.gallery : [product?.image_url].filter(Boolean) as string[];

  const handleAddToCart = async () => {
    if (!user) {
      notify('Please login to add items to cart', 'error');
      navigate('/login');
      return;
    }
    if (product) {
      await addToCart(product, quantity);
      notify('Added to cart successfully');
    }
  };

  const handleBuyNow = async () => {
    if (!user) {
      notify('Please login to purchase', 'error');
      navigate('/login');
      return;
    }
    if (product) {
      await addToCart(product, quantity);
      navigate('/checkout');
    }
  };

  const toggleWishlist = async () => {
    if (!user) {
      notify('Please login to use wishlist', 'error');
      return;
    }
    if (wishlisted) {
      await supabase.from('wishlists').delete().eq('user_id', user.id).eq('product_id', id);
      setWishlisted(false);
      notify('Removed from wishlist');
    } else {
      await supabase.from('wishlists').insert({ user_id: user.id, product_id: id });
      setWishlisted(true);
      notify('Added to wishlist');
    }
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !product) return;
    const { data } = await supabase
      .from('reviews')
      .insert({ product_id: product.id, user_id: user.id, rating: reviewRating, comment: reviewComment })
      .select('*, profile:profiles(*)')
      .single();
    if (data) {
      setReviews((prev) => [data as any, ...prev]);
      setReviewComment('');
      notify('Review submitted successfully');
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream pt-20">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-clay-200 border-t-terracotta" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-cream pt-20">
        <p className="mb-4 text-xl text-clay-600">Product not found</p>
        <Link to="/products" className="btn-primary">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="container-max px-4 py-8 sm:px-6 lg:px-8">
        <Link to="/products" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-clay-600 hover:text-terracotta">
          <ArrowLeft size={16} /> Back to Products
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Gallery */}
          <div>
            <div className="mb-4 overflow-hidden rounded-2xl bg-white shadow-sm">
              <img
                src={gallery[activeImage]}
                alt={product.name}
                className="aspect-square w-full object-cover"
              />
            </div>
            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`h-20 w-20 overflow-hidden rounded-xl border-2 transition-all ${
                      activeImage === i ? 'border-terracotta' : 'border-clay-200'
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <div className="mb-2 flex gap-2">
              {product.is_new && <span className="rounded-full bg-sage px-3 py-1 text-xs font-semibold text-white">New Arrival</span>}
              {product.is_featured && <span className="rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-white">Featured</span>}
            </div>
            <h1 className="mb-3 font-serif text-3xl font-bold text-clay-800">{product.name}</h1>
            <div className="mb-4 flex items-center gap-4">
              <StarRating rating={product.rating} showNumber reviewCount={product.review_count} />
              <span className={`text-sm font-medium ${product.stock > 0 ? 'text-sage' : 'text-terracotta'}`}>
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>
            <p className="mb-6 font-serif text-3xl font-bold text-terracotta">{formatPrice(product.price)}</p>
            <p className="mb-6 leading-relaxed text-clay-600">{product.description}</p>

            {/* Artisan Info */}
            {product.artisan && (
              <div className="mb-6 flex items-center gap-3 rounded-xl bg-clay-50 p-4">
                <img
                  src={product.artisan.photo_url}
                  alt={product.artisan.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-xs text-clay-500">Crafted by</p>
                  <p className="font-semibold text-clay-800">{product.artisan.name}</p>
                  <p className="text-xs text-clay-500">{product.artisan.specialty} - {product.artisan.location}</p>
                </div>
              </div>
            )}

            {/* Details Grid */}
            <div className="mb-6 grid grid-cols-2 gap-4 rounded-xl bg-clay-50 p-4">
              <div>
                <p className="text-xs font-medium text-clay-400">Materials</p>
                <p className="text-sm text-clay-700">{product.materials || 'Natural clay'}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-clay-400">Dimensions</p>
                <p className="text-sm text-clay-700">{product.dimensions || 'Standard'}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-clay-400">Category</p>
                <p className="text-sm text-clay-700">{product.category?.name || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-clay-400">Availability</p>
                <p className="text-sm text-clay-700">{product.stock > 0 ? 'Available' : 'Out of stock'}</p>
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="mb-6 flex items-center gap-4">
              <div className="flex items-center rounded-full border border-clay-200 bg-white">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-10 w-10 items-center justify-center text-clay-600 hover:text-terracotta"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-semibold text-clay-800">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="flex h-10 w-10 items-center justify-center text-clay-600 hover:text-terracotta"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                onClick={toggleWishlist}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-clay-200 transition-colors hover:border-terracotta"
              >
                <Heart size={20} className={wishlisted ? 'fill-terracotta text-terracotta' : 'text-clay-500'} />
              </button>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button onClick={handleAddToCart} className="btn-secondary flex-1">
                <ShoppingCart size={18} /> Add to Cart
              </button>
              <button onClick={handleBuyNow} className="btn-primary flex-1">
                Buy Now
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-6 flex items-center gap-6 text-sm text-clay-500">
              <span className="flex items-center gap-2"><Truck size={18} className="text-terracotta" /> Free shipping over $100</span>
              <span className="flex items-center gap-2"><Shield size={18} className="text-terracotta" /> Secure checkout</span>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-16">
          <h2 className="mb-6 font-serif text-2xl font-bold text-clay-800">Customer Reviews ({reviews.length})</h2>

          {/* Write Review */}
          {user && (
            <form onSubmit={submitReview} className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="mb-4 font-semibold text-clay-800">Write a Review</h3>
              <div className="mb-4 flex items-center gap-2">
                <span className="text-sm text-clay-600">Your rating:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                  >
                    <Star
                      size={20}
                      className={star <= reviewRating ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200'}
                    />
                  </button>
                ))}
              </div>
              <textarea
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your thoughts about this product..."
                className="input-field mb-3 min-h-[100px] resize-none"
                required
              />
              <button type="submit" className="btn-primary">Submit Review</button>
            </form>
          )}

          {/* Reviews List */}
          {reviews.length === 0 ? (
            <p className="rounded-2xl bg-white p-8 text-center text-clay-500 shadow-sm">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="rounded-2xl bg-white p-6 shadow-sm">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-clay-100 font-semibold text-clay-600">
                        {review.profile?.full_name?.charAt(0) || 'U'}
                      </div>
                      <div>
                        <p className="font-semibold text-clay-800">{review.profile?.full_name || 'Anonymous'}</p>
                        <StarRating rating={review.rating} size={14} />
                      </div>
                    </div>
                  </div>
                  <p className="text-clay-600">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
