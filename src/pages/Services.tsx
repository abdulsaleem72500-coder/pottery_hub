import { ShoppingBag, Megaphone, Palette, GraduationCap, TrendingUp, BookOpen, Truck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    { icon: ShoppingBag, title: 'Online Pottery Marketplace', desc: 'A curated digital marketplace where customers can discover and purchase authentic, handcrafted pottery directly from artisans worldwide.' },
    { icon: Megaphone, title: 'Artisan Promotion', desc: 'We showcase artisan stories, skills, and creations through featured profiles, social media campaigns, and promotional events.' },
    { icon: Palette, title: 'Custom Pottery Orders', desc: 'Customers can request bespoke pottery pieces tailored to their specifications, working directly with artisans to bring their vision to life.' },
    { icon: GraduationCap, title: 'Pottery Workshops', desc: 'Online and in-person workshops taught by master artisans, covering techniques from basic wheel throwing to advanced glazing.' },
    { icon: TrendingUp, title: 'Digital Marketing Support', desc: 'Comprehensive marketing assistance including photography, product descriptions, SEO, and social media management for artisans.' },
    { icon: BookOpen, title: 'Learning Resources', desc: 'A rich library of articles, video tutorials, and guides about pottery history, techniques, and the cultural significance of ceramic arts.' },
    { icon: Truck, title: 'Delivery Support', desc: 'Reliable, secure shipping services that ensure fragile pottery pieces arrive safely at your doorstep, anywhere in the world.' },
  ];

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Hero */}
      <div className="relative overflow-hidden bg-clay-800 py-20">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/6693557/pexels-photo-6693557.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative container-max px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-4 font-serif text-4xl font-bold text-white sm:text-5xl">Our Services</h1>
          <p className="mx-auto max-w-2xl text-clay-200">
            Comprehensive support for artisans and customers alike, from marketplace tools to educational resources.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <div
                key={i}
                className="group rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-terracotta/10 transition-colors group-hover:bg-terracotta">
                  <service.icon size={26} className="text-terracotta transition-colors group-hover:text-white" />
                </div>
                <h3 className="mb-3 font-serif text-xl font-semibold text-clay-800">{service.title}</h3>
                <p className="text-sm leading-relaxed text-clay-500">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-clay-50 py-20">
        <div className="container-max px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 font-serif text-3xl font-bold text-clay-800">Ready to Get Started?</h2>
          <p className="mx-auto mb-8 max-w-xl text-clay-500">
            Whether you're an artisan looking to sell your craft or a customer searching for unique handmade pottery,
            we're here to help.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/register" className="btn-primary">Join as Artisan <ArrowRight size={18} /></Link>
            <Link to="/products" className="btn-secondary">Browse Products</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
