export type UserType = 'customer' | 'artisan' | 'admin';

export interface Profile {
  id: string;
  full_name: string;
  phone: string;
  user_type: UserType;
  avatar_url: string;
  bio: string;
  location: string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  created_at: string;
}

export interface Artisan {
  id: string;
  profile_id: string | null;
  name: string;
  location: string;
  years_experience: number;
  specialty: string;
  bio: string;
  photo_url: string;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  gallery: string[];
  category_id: string | null;
  artisan_id: string | null;
  rating: number;
  review_count: number;
  stock: number;
  materials: string;
  dimensions: string;
  is_featured: boolean;
  is_new: boolean;
  popularity: number;
  created_at: string;
  category?: Category;
  artisan?: Artisan;
}

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  product?: Product;
}

export interface Order {
  id: string;
  user_id: string;
  total: number;
  status: string;
  shipping_address: string;
  phone: string;
  payment_method: string;
  customer_name: string;
  customer_email: string;
  created_at: string;
  order_items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  price: number;
  quantity: number;
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  comment: string;
  created_at: string;
  profile?: Profile;
}

export interface WishlistItem {
  id: string;
  user_id: string;
  product_id: string;
  product?: Product;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  created_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  label: string;
  recipient: string;
  street: string;
  city: string;
  postal_code: string;
  phone: string;
  created_at: string;
}
