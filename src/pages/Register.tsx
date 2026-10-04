import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone, Eye, EyeOff, ArrowRight, UserCircle, Wrench } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/Toast';
import type { UserType } from '@/types';

export default function Register() {
  const { signUp } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [userType, setUserType] = useState<UserType>('customer');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const { error } = await signUp(form.email, form.password, form.fullName, form.phone, userType);
    setLoading(false);
    if (error) {
      notify(error, 'error');
    } else {
      notify('Account created successfully!');
      navigate('/');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-clay-50 px-4 py-12 pt-20">
      <div className="w-full max-w-lg">
        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-terracotta">
              <span className="font-serif text-2xl font-bold text-white">P</span>
            </div>
            <h1 className="font-serif text-2xl font-bold text-clay-800">Create Account</h1>
            <p className="mt-1 text-sm text-clay-500">Join the Pottery Digital Hub community</p>
          </div>

          {/* User Type Selection */}
          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-clay-700">I want to join as</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setUserType('customer')}
                className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all ${
                  userType === 'customer' ? 'border-terracotta bg-terracotta/5' : 'border-clay-200 hover:border-clay-300'
                }`}
              >
                <UserCircle size={28} className={userType === 'customer' ? 'text-terracotta' : 'text-clay-400'} />
                <span className={`text-sm font-semibold ${userType === 'customer' ? 'text-terracotta' : 'text-clay-600'}`}>Customer</span>
              </button>
              <button
                type="button"
                onClick={() => setUserType('artisan')}
                className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all ${
                  userType === 'artisan' ? 'border-terracotta bg-terracotta/5' : 'border-clay-200 hover:border-clay-300'
                }`}
              >
                <Wrench size={28} className={userType === 'artisan' ? 'text-terracotta' : 'text-clay-400'} />
                <span className={`text-sm font-semibold ${userType === 'artisan' ? 'text-terracotta' : 'text-clay-600'}`}>Artisan</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-clay-700">Full Name</label>
              <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-clay-400" />
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="input-field pl-10"
                  placeholder="John Doe"
                />
              </div>
              {errors.fullName && <p className="mt-1 text-xs text-terracotta">{errors.fullName}</p>}
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-clay-700">Email</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-clay-400" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-field pl-10"
                    placeholder="your@email.com"
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs text-terracotta">{errors.email}</p>}
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-clay-700">Phone</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-clay-400" />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="input-field pl-10"
                    placeholder="+91 98765 43210"
                  />
                </div>
                {errors.phone && <p className="mt-1 text-xs text-terracotta">{errors.phone}</p>}
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-clay-700">Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-clay-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="input-field px-10"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-clay-400 hover:text-clay-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <p className="mt-1 text-xs text-terracotta">{errors.password}</p>}
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-clay-700">Confirm Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-clay-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    className="input-field pl-10"
                    placeholder="••••••••"
                  />
                </div>
                {errors.confirmPassword && <p className="mt-1 text-xs text-terracotta">{errors.confirmPassword}</p>}
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
              {loading ? 'Creating account...' : 'Create Account'} <ArrowRight size={18} />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-clay-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-terracotta hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
