import { useState, type FormEvent } from 'react';
import { ExternalLink, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { contact, site } from 'virtual:content';
import Layout from '@/components/layout/Layout';
import PageHeader from '@/components/PageHeader';

const labelClass = 'block text-xs uppercase tracking-wider text-arch-dark mb-2';
const inputClass =
  'w-full px-3 py-2 border border-arch-lines/40 focus:border-arch-dark focus:outline-none bg-transparent rounded-none text-sm';
const detailClass = 'text-xs uppercase tracking-wider text-arch-medium mb-1 font-mono';

const fields = [
  { name: 'name', label: 'Full Name', type: 'text' },
  { name: 'email', label: 'Email Address', type: 'email' },
  {
    name: 'subject',
    label: 'Project Typology / Subject',
    type: 'text',
    placeholder: 'e.g. Residential Villa, Master Plan, Experience Centre',
  },
];

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.join(', '))}`;

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  // The form doesn't send anything yet; it will be connected to Netlify Forms.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Layout>
      <section className="pt-8 md:pt-12 pb-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <PageHeader kicker={contact.kicker} heading={contact.heading} intro={contact.body} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-light mb-6 flex items-center gap-2 text-arch-dark">
                <MessageSquare size={20} className="text-arch-medium" />
                {contact.form_heading}
              </h2>
              <p className="text-arch-medium mb-8 text-sm font-light">{contact.form_intro}</p>

              {submitted ? (
                <div
                  role="status"
                  className="p-6 bg-arch-lines/10 border border-arch-lines/30 text-arch-dark text-sm animate-fade-in"
                >
                  {contact.form_thanks}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {fields.map(({ name, label, type, placeholder }) => (
                    <div key={name}>
                      <label htmlFor={name} className={labelClass}>{label}</label>
                      <input id={name} name={name} type={type} placeholder={placeholder} required className={inputClass} />
                    </div>
                  ))}
                  <div>
                    <label htmlFor="message" className={labelClass}>Project Overview</label>
                    <textarea id="message" name="message" rows={5} required className={inputClass} />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center h-10 px-8 bg-arch-dark text-white hover:bg-black dark:text-arch-background dark:hover:bg-white uppercase text-xs tracking-widest font-medium transition-colors"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>

            <div className="lg:pl-6 border-t lg:border-t-0 lg:border-l border-arch-lines/15 pt-8 lg:pt-0">
              <h2 className="text-2xl font-light mb-6 text-arch-dark">{contact.office_heading}</h2>
              <p className="text-arch-medium mb-8 text-sm font-light leading-relaxed">{contact.office_intro}</p>

              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <Mail size={18} className="text-arch-medium flex-shrink-0 mt-1" />
                  <div>
                    <h3 className={detailClass}>Email</h3>
                    <a href={`mailto:${site.email}`} className="text-arch-dark hover:underline">{site.email}</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone size={18} className="text-arch-medium flex-shrink-0 mt-1" />
                  <div>
                    <h3 className={detailClass}>Phone</h3>
                    <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="text-arch-dark hover:underline">{site.phone}</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin size={18} className="text-arch-medium flex-shrink-0 mt-1" />
                  <div>
                    <h3 className={detailClass}>Office Address</h3>
                    <address className="not-italic text-arch-dark leading-relaxed font-light">
                      {site.address.map(line => (
                        <div key={line}>{line}</div>
                      ))}
                    </address>
                  </div>
                </div>

                <div className="pt-4 border-t border-arch-lines/15">
                  <h3 className="text-xs uppercase tracking-wider text-arch-medium mb-3 font-mono">Office Hours</h3>
                  <dl className="grid grid-cols-2 gap-2 text-xs text-arch-dark font-light">
                    {site.hours.map(({ days, time }) => (
                      <div key={days} className="contents">
                        <dt className="text-arch-medium">{days}:</dt>
                        <dd>{time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="pt-2">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-arch-dark underline underline-offset-4 hover:text-arch-medium"
                  >
                    View on Google Maps <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
