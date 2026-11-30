import { useState } from 'react';
import { Check, Mail, MapPin, Phone } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isValidEmail } from '../utils/validators';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const SOCIALS = [
  { name: 'Instagram', handle: '@fabrico.atelier', href: 'https://instagram.com/fabrico-atelier' },
  { name: 'Facebook', handle: 'Fabrico Maison', href: 'https://facebook.com/fabrico-atelier' },
  { name: 'TikTok', handle: '@fabrico.atelier', href: 'https://tiktok.com/@fabrico-atelier' },
  { name: 'Pinterest', handle: 'Fabrico Textiles', href: 'https://pinterest.com/fabrico-atelier' },
];

export default function Contact() {
  useDocumentTitle('Contact', 'Reach the Fabrico atelier and client care team.');

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!isValidEmail(form.email)) nextErrors.email = 'Please enter a valid email.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
      <div className="max-w-2xl pb-10 border-b border-border">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark">
          Client Care &amp; Press
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mt-1">
          Contact the Atelier
        </h1>
        <p className="text-base text-grey mt-3">
          Questions on sizing, fabric provenance, or private appointments? Write to our studio
          team.
        </p>
      </div>

      <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white border border-border p-7 rounded-[2px] space-y-5">
            <h2 className="font-serif text-2xl text-charcoal">New York Showroom</h2>
            <div className="space-y-3 text-sm text-grey">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-dark shrink-0 mt-1" />
                <span>142 Mercer Street, Suite 4B, New York, NY 10012</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-dark shrink-0" />
                <span>atelier@fabrico.store</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-dark shrink-0" />
                <span>+1 (212) 555-0148</span>
              </p>
            </div>
          </div>

          <div className="bg-white border-stitch p-7 rounded-[2px] space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-charcoal font-medium">
              Follow the Maison
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 border border-border hover:border-charcoal bg-cream/60 rounded-[2px] transition-colors"
                >
                  <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium">
                    {s.name}
                  </p>
                  <p className="text-xs text-grey mt-0.5">{s.handle}</p>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7 bg-white border border-border p-7 sm:p-10 rounded-[2px]">
          {sent ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-cream border border-gold flex items-center justify-center">
                <Check className="w-5 h-5 text-gold-dark" />
              </div>
              <h2 className="font-serif text-2xl text-charcoal">Message Received</h2>
              <p className="text-sm text-grey max-w-md mx-auto">
                Thank you for reaching out. Our client care specialists respond within one
                business day. (Frontend demonstration form.)
              </p>
              <Button variant="secondary" onClick={() => setSent(false)}>
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <h2 className="font-serif text-2xl text-charcoal">Send a Note</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input
                  label="Your Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  error={errors.name}
                  placeholder="Julian Vance"
                  required
                />
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  error={errors.email}
                  placeholder="julian@example.com"
                  required
                />
              </div>
              <Input
                label="Subject (Optional)"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Garment sizing or fabric inquiry"
              />
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="How can our atelier assist you?"
                  className={`w-full bg-white border px-3.5 py-2.5 text-sm text-charcoal rounded-[2px] focus:outline-none focus:border-charcoal ${
                    errors.message ? 'border-red-600' : 'border-border'
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-red-700" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>
              <Button type="submit" variant="primary" size="lg">
                Send Inquiry
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
