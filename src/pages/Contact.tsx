import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { Mail, Phone, MapPin, MessageSquare, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import contactDataRaw from '@/data/contact.json';
import { ContactInfo } from '@/data/types';

const Contact = () => {
  const contact = contactDataRaw as ContactInfo;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <Layout>
      <section className="pt-8 md:pt-12 pb-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <header className="mb-16">
            <span className="text-xs uppercase tracking-widest text-arch-medium block mb-2 font-mono">
              Inquiries & Commissions
            </span>
            <h1 className="text-4xl md:text-5xl font-light text-arch-dark tracking-tight mb-4">
              Contact Ravi Kumbham Architects
            </h1>
            <p className="text-arch-medium text-lg font-light max-w-2xl leading-relaxed">
              We welcome dialogue with prospective clients, developers, and collaborators regarding architectural commissions, master plans, and ecological design.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-light mb-6 flex items-center gap-2 text-arch-dark">
                <MessageSquare size={20} className="text-arch-medium" />
                Initiate a Project
              </h2>
              <p className="text-arch-medium mb-8 text-sm font-light">
                Please provide details regarding your site, scope of work, and project timeline. Our team will review and respond promptly.
              </p>

              {submitted ? (
                <div className="p-6 bg-arch-lines/10 border border-arch-lines/30 text-arch-dark text-sm animate-fade-in">
                  Thank you for contacting Ravi Kumbham Architects. We have received your inquiry and will be in touch shortly.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-xs uppercase tracking-wider text-arch-dark mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-arch-lines/40 focus:border-arch-dark focus:outline-none bg-transparent rounded-none text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs uppercase tracking-wider text-arch-dark mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-arch-lines/40 focus:border-arch-dark focus:outline-none bg-transparent rounded-none text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs uppercase tracking-wider text-arch-dark mb-2">
                      Project Typology / Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Residential Villa, Master Plan, Experience Centre"
                      required
                      className="w-full px-3 py-2 border border-arch-lines/40 focus:border-arch-dark focus:outline-none bg-transparent rounded-none text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs uppercase tracking-wider text-arch-dark mb-2">
                      Project Overview
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-3 py-2 border border-arch-lines/40 focus:border-arch-dark focus:outline-none bg-transparent rounded-none text-sm"
                    ></textarea>
                  </div>

                  <Button
                    type="submit"
                    className="bg-arch-dark hover:bg-black text-white px-8 py-3 rounded-none uppercase text-xs tracking-widest font-medium"
                  >
                    Send Inquiry
                  </Button>
                </form>
              )}
            </div>

            {/* Office Details */}
            <div className="lg:pl-6 border-t lg:border-t-0 lg:border-l border-arch-lines/15 pt-8 lg:pt-0">
              <h2 className="text-2xl font-light mb-6 text-arch-dark">Office Details</h2>
              <p className="text-arch-medium mb-8 text-sm font-light leading-relaxed">
                Our main office is situated in Hyderabad, Telangana. Consultations are available both at our office and on site by prior appointment.
              </p>

              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <Mail size={18} className="text-arch-medium flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-arch-medium mb-1 font-mono">Email</h3>
                    <a href={`mailto:${contact.Email || '[email address]'}`} className="text-arch-dark hover:underline">
                      {contact.Email || '[email address]'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone size={18} className="text-arch-medium flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-arch-medium mb-1 font-mono">Phone</h3>
                    <span className="text-arch-dark">
                      {contact.Phone || '+91 [Phone Number]'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin size={18} className="text-arch-medium flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-arch-medium mb-1 font-mono">Office Address</h3>
                    <address className="not-italic text-arch-dark leading-relaxed font-light">
                      {contact.Address_Line_1?.replace(/^\[|\]$/g, '') || 'Ravi Kumbham Architects'}<br />
                      {contact.Address_Line_2?.replace(/^\[|\]$/g, '') || 'Jubilee Hills / Kokapet'}<br />
                      {contact.City_Pincode?.replace(/^\[|\]$/g, '') || 'Hyderabad, Telangana'}
                    </address>
                  </div>
                </div>

                <div className="pt-4 border-t border-arch-lines/15">
                  <h3 className="text-xs uppercase tracking-wider text-arch-medium mb-3 font-mono">Office Hours</h3>
                  <div className="grid grid-cols-2 gap-2 text-xs text-arch-dark font-light">
                    <div className="text-arch-medium">Monday – Friday:</div>
                    <div>{contact.Office_Hours_Weekdays || '9:30 AM – 6:30 PM'}</div>
                    <div className="text-arch-medium">Saturday:</div>
                    <div>{contact.Office_Hours_Saturday || 'By appointment'}</div>
                    <div className="text-arch-medium">Sunday:</div>
                    <div>{contact.Office_Hours_Sunday || 'Closed'}</div>
                  </div>
                </div>

                {contact.Google_Maps_URL && (
                  <div className="pt-2">
                    <a
                      href={contact.Google_Maps_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-arch-dark underline underline-offset-4 hover:text-arch-medium"
                    >
                      View on Google Maps <ExternalLink size={12} />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
