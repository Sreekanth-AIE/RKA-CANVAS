import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { categories, projects, site } from 'virtual:content';

const linkClass = 'text-arch-medium hover:text-arch-dark';

const Footer = () => (
  <footer className="bg-arch-background border-t border-arch-lines/10 pt-16 pb-8">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-4">
          <h3 className="text-xl font-light mb-4">{site.name}</h3>
          <p className="flex items-center gap-2 text-arch-medium text-sm">
            <Mail size={16} />
            <a href={`mailto:${site.email}`} className="hover:text-arch-dark">{site.email}</a>
          </p>
          <p className="flex items-center gap-2 text-arch-medium text-sm">
            <Phone size={16} />
            <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-arch-dark">{site.phone}</a>
          </p>
          <div className="flex items-start gap-2 text-arch-medium text-sm">
            <MapPin size={16} className="mt-1 flex-shrink-0" />
            <address className="not-italic">
              {site.address.map(line => (
                <div key={line}>{line}</div>
              ))}
            </address>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-light mb-4">Monograph Navigation</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="space-y-2">
              <p><Link to="/" className={linkClass}>Home</Link></p>
              <p><Link to="/about" className={linkClass}>About Practice</Link></p>
              <p><Link to="/works" className={linkClass}>All Works ({projects.length})</Link></p>
              <p><Link to="/team" className={linkClass}>Our Team</Link></p>
            </div>
            <div className="space-y-2">
              {categories.map(c => (
                <p key={c.slug}><Link to={`/works/${c.slug}`} className={linkClass}>{c.label}</Link></p>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-light mb-4">Journal & Social</h3>
          <a
            href={site.instagram_url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 mb-6 rounded-full border border-arch-lines/30 flex items-center justify-center hover:border-arch-dark transition-colors"
            aria-label="Instagram"
          >
            <Instagram size={18} />
          </a>
          <p className="text-xs text-arch-medium leading-relaxed font-light">
            Follow {site.instagram_handle} {site.footer_note}
          </p>
        </div>
      </div>

      <div className="mt-16 pt-6 border-t border-arch-lines/10 text-xs text-arch-medium flex flex-col md:flex-row justify-between gap-4 font-mono">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/works" className="hover:text-arch-dark">Portfolio</Link>
          <Link to="/contact" className="hover:text-arch-dark">Contact Atelier</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
