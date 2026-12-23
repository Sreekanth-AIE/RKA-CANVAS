import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Instagram, MapPin } from 'lucide-react';
import contactDataRaw from '@/data/contact.json';
import categoriesData from '@/data/categories.json';
import projectsData from '@/data/projects.json';
import { Category, ContactInfo } from '@/data/types';

const categories = categoriesData as Category[];
const projectCount = projectsData.length;

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const contact = contactDataRaw as ContactInfo;

  return (
    <footer className="bg-arch-background border-t border-arch-lines/10 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Firm Contact */}
          <div className="space-y-4">
            <h3 className="text-xl font-light mb-4">{contact.Firm_Name || 'Ravi Kumbham Architects'}</h3>
            <p className="flex items-center gap-2 text-arch-medium text-sm">
              <Mail size={16} />
              <a href={`mailto:${contact.Email || '[email address]'}`} className="hover:text-arch-dark">
                {contact.Email || '[email address]'}
              </a>
            </p>
            {contact.Phone && !contact.Phone.includes('[') && (
              <p className="flex items-center gap-2 text-arch-medium text-sm">
                <Phone size={16} />
                <span className="hover:text-arch-dark">{contact.Phone}</span>
              </p>
            )}
            <p className="flex items-start gap-2 text-arch-medium text-sm">
              <MapPin size={16} className="mt-1 flex-shrink-0" />
              <span>
                {contact.Address_Line_1?.replace(/^\[|\]$/g, '') || 'Ravi Kumbham Architects'}<br />
                {contact.Address_Line_2?.replace(/^\[|\]$/g, '') || 'Jubilee Hills / Kokapet'}<br />
                {contact.City_Pincode?.replace(/^\[|\]$/g, '') || 'Hyderabad, Telangana'}
              </span>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-light mb-4">Monograph Navigation</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="space-y-2">
                <p><Link to="/" className="text-arch-medium hover:text-arch-dark">Home</Link></p>
                <p><Link to="/about" className="text-arch-medium hover:text-arch-dark">About Practice</Link></p>
                <p><Link to="/works" className="text-arch-medium hover:text-arch-dark">All Works ({projectCount})</Link></p>
                <p><Link to="/team" className="text-arch-medium hover:text-arch-dark">Our Team</Link></p>
              </div>
              <div className="space-y-2">
                {categories.map(c => (
                  <p key={c.slug}><Link to={`/works/${c.slug}`} className="text-arch-medium hover:text-arch-dark">{c.label}</Link></p>
                ))}
              </div>
            </div>
          </div>

          {/* Follow Us / Social */}
          <div>
            <h3 className="text-xl font-light mb-4">Journal & Social</h3>
            <div className="flex gap-4 mb-6">
              <a
                href={contact.Instagram_URL || 'https://instagram.com/'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-arch-lines/30 flex items-center justify-center hover:border-arch-dark transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
            <p className="text-xs text-arch-medium leading-relaxed font-light">
              Follow {contact.Instagram_Handle || '[instagram handle]'} for ongoing construction monographs, spatial studies, and ecological master planning updates across Telangana.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 pt-6 border-t border-arch-lines/10 text-xs text-arch-medium flex flex-col md:flex-row justify-between gap-4 font-mono">
          <p>© {currentYear} {contact.Firm_Name || 'Ravi Kumbham Architects'}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/works" className="hover:text-arch-dark">Portfolio</Link>
            <Link to="/contact" className="hover:text-arch-dark">Contact Atelier</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
