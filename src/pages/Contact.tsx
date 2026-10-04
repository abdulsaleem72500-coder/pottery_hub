import { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube, Send, CheckCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/components/Toast';

export default function Contact() {
  const { notify } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const { error } = await supabase.from('contact_messages').insert(form);
    setSubmitting(false);
    if (error) {
      notify('Failed to send message. Please try again.', 'error');
    } else {
      setSubmitted(true);
      notify('Message sent successfully!');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'hello@potteryhub.com', href: 'mailto:hello@potteryhub.com' },
    { icon: Phone, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
    { icon: MapPin, label: 'Location', value: 'Khurja, Uttar Pradesh, India', href: '#' },
  ];

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Hero */}
      <div className="relative overflow-hidden bg-clay-800 py-20">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/39533489/pexels-photo-39533489.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative container-max px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-4 font-serif text-4xl font-bold text-white sm:text-5xl">Get in Touch</h1>
          <p className="mx-auto max-w-2xl text-clay-200">
            Have questions about our products, artisans, or services? We'd love to hear from you.
          </p>
        </div>
      </div>

      <div className="container-max px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Form */}
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="mb-6 font-serif text-2xl font-bold text-clay-800">Send us a Message</h2>
            {submitted && (
              <div className="mb-6 flex items-center gap-3 rounded-xl bg-sage/10 p-4 text-sage">
                <CheckCircle size={20} />
                <span className="text-sm font-medium">Thank you! Your message has been sent successfully.</span>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-clay-700">Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-field"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-clay-700">Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-field"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-clay-700">Phone</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="input-field"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-clay-700">Subject *</label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="input-field"
                    placeholder="How can we help?"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-clay-700">Message *</label>
                <textarea
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="input-field min-h-[150px] resize-none"
                  placeholder="Tell us more..."
                />
              </div>
              <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-50">
                {submitting ? 'Sending...' : 'Send Message'} <Send size={18} />
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h2 className="mb-6 font-serif text-2xl font-bold text-clay-800">Contact Information</h2>
              <div className="space-y-6">
                {contactInfo.map((info, i) => (
                  <a
                    key={i}
                    href={info.href}
                    className="flex items-center gap-4 group"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-clay-100 transition-colors group-hover:bg-terracotta">
                      <info.icon size={20} className="text-terracotta transition-colors group-hover:text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-clay-400">{info.label}</p>
                      <p className="font-semibold text-clay-800">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h2 className="mb-4 font-serif text-2xl font-bold text-clay-800">Follow Us</h2>
              <p className="mb-4 text-sm text-clay-500">Stay connected and see the latest pottery creations.</p>
              <div className="flex gap-3">
                {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-clay-100 text-clay-600 transition-all hover:bg-terracotta hover:text-white"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative h-64 bg-clay-100">
                <iframe
                  title="Location Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=77.9%2C28.1%2C78.1%2C28.3&layer=mapnik"
                  className="h-full w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
