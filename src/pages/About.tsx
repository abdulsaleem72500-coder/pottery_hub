import { Target, Eye, Heart, Users, Globe, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Hero */}
      <div className="relative overflow-hidden bg-clay-800 py-20">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.pexels.com/photos/36731508/pexels-photo-36731508.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative container-max px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-4 font-serif text-4xl font-bold text-white sm:text-5xl">About Pottery Digital Hub</h1>
          <p className="mx-auto max-w-2xl text-clay-200">
            A platform born from a passion for traditional pottery and a vision to bring artisanal craftsmanship
            into the digital age.
          </p>
        </div>
      </div>

      {/* Story */}
      <section className="section-padding">
        <div className="container-max grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-terracotta">Our Story</span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-clay-800">Bridging Tradition and Technology</h2>
            <p className="mt-4 leading-relaxed text-clay-600">
              Pottery Digital Hub was created to preserve and promote the ancient art of pottery in the modern world.
              For thousands of years, skilled artisans have shaped clay into beautiful, functional objects. Today,
              many of these traditional crafts are at risk of being lost as mass production replaces handmade goods.
            </p>
            <p className="mt-4 leading-relaxed text-clay-600">
              Our platform connects these talented craftspeople directly with customers who appreciate authentic,
              handmade pottery. By providing digital tools, marketing support, and a global marketplace, we help
              artisans sustain their livelihoods and keep their cultural heritage alive.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="https://images.pexels.com/photos/16303094/pexels-photo-16303094.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Pottery making"
              className="w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-clay-50 section-padding">
        <div className="container-max grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-terracotta/10">
              <Target size={28} className="text-terracotta" />
            </div>
            <h3 className="mb-3 font-serif text-2xl font-bold text-clay-800">Our Mission</h3>
            <p className="leading-relaxed text-clay-600">
              To empower pottery artisans by providing them with a digital platform to showcase and sell their
              creations globally. We strive to preserve traditional pottery techniques, support artisan
              communities, and make authentic handcrafted pottery accessible to customers worldwide.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sage/10">
              <Eye size={28} className="text-sage" />
            </div>
            <h3 className="mb-3 font-serif text-2xl font-bold text-clay-800">Our Vision</h3>
            <p className="leading-relaxed text-clay-600">
              A world where traditional pottery thrives alongside modern technology, where every artisan can earn
              a dignified living from their craft, and where customers can easily find and own unique, meaningful
              pieces that carry the story of their maker.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-max">
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-terracotta">What We Stand For</span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-clay-800">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Heart, title: 'Authenticity', desc: 'Every piece is genuinely handcrafted by skilled artisans using traditional methods.' },
              { icon: Users, title: 'Empowerment', desc: 'We provide tools and resources that help artisans grow their businesses sustainably.' },
              { icon: Globe, title: 'Accessibility', desc: 'Bringing traditional pottery from remote workshops to customers around the world.' },
              { icon: Sparkles, title: 'Quality', desc: 'We curate only the finest handcrafted pottery, ensuring every piece meets high standards.' },
            ].map((val, i) => (
              <div key={i} className="rounded-2xl bg-white p-6 text-center shadow-sm transition-all hover:shadow-lg">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-clay-100">
                  <val.icon size={24} className="text-terracotta" />
                </div>
                <h3 className="mb-2 font-serif text-lg font-semibold text-clay-800">{val.title}</h3>
                <p className="text-sm text-clay-500">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Help */}
      <section className="bg-clay-800 py-20">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl shadow-lg">
              <img
                src="https://images.pexels.com/photos/5642023/pexels-photo-5642023.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Artisan at work"
                className="w-full object-cover"
              />
            </div>
            <div>
              <h2 className="mb-4 font-serif text-3xl font-bold text-white">How Technology Helps</h2>
              <ul className="space-y-4">
                {[
                  'Digital marketplace giving artisans global reach without middlemen',
                  'Online workshops and learning resources to pass skills to new generations',
                  'Data-driven insights help artisans understand what customers love',
                  'Secure payment systems ensure fair, transparent compensation',
                  'Social features that build community among artisans and customers',
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-clay-100">
                    <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-terracotta text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="text-sm leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
