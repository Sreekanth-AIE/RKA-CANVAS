
import { Link } from 'react-router-dom';
import { Mail, Phone, Instagram, Linkedin, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-arch-background border-t border-arch-lines/10 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-light mb-4">Contact</h3>
            <p className="flex items-center gap-2 text-arch-medium">
              <Mail size={16} />
              <a href="mailto:info@studiorka.com" className="hover:text-arch-dark">info@studiorka.com</a>
            </p>
            <p className="flex items-center gap-2 text-arch-medium">
              <Phone size={16} />
              <a href="tel:+1234567890" className="hover:text-arch-dark">+1 (234) 567-890</a>
            </p>
            <p className="flex items-start gap-2 text-arch-medium">
              <MapPin size={16} className="mt-1 flex-shrink-0" />
              <span>123 Architecture Street<br />Design District<br />Creativity City, 10001</span>
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-light mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <p><Link to="/" className="text-arch-medium hover:text-arch-dark">Home</Link></p>
                <p><Link to="/about" className="text-arch-medium hover:text-arch-dark">About</Link></p>
                <p><Link to="/works" className="text-arch-medium hover:text-arch-dark">Works</Link></p>
                <p><Link to="/team" className="text-arch-medium hover:text-arch-dark">Team</Link></p>
              </div>
              <div className="space-y-2">
                <p><Link to="/works/houses" className="text-arch-medium hover:text-arch-dark">Houses</Link></p>
                <p><Link to="/works/offices" className="text-arch-medium hover:text-arch-dark">Offices</Link></p>
                <p><Link to="/works/apartments" className="text-arch-medium hover:text-arch-dark">Apartments</Link></p>
                <p><Link to="/works/masterplans" className="text-arch-medium hover:text-arch-dark">Master Plans</Link></p>
              </div>
            </div>
          </div>
          
          {/* Social & Subscribe */}
          <div>
            <h3 className="text-xl font-light mb-4">Follow Us</h3>
            <div className="flex gap-4 mb-6">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full border border-arch-lines/30 flex items-center justify-center hover:border-arch-dark transition-colors">
                <Instagram size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-arch-lines/30 flex items-center justify-center hover:border-arch-dark transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
            <div>
              <p className="text-sm text-arch-medium mb-3">Stay updated with our latest projects</p>
              <form className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-transparent border border-arch-lines/30 px-3 py-2 text-sm flex-1 focus:outline-none focus:border-arch-dark"
                />
                <button 
                  type="submit"
                  className="bg-arch-dark text-white px-4 py-2 text-sm hover:bg-black transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-16 pt-6 border-t border-arch-lines/10 text-sm text-arch-medium flex flex-col md:flex-row justify-between gap-4">
          <p>© {currentYear} Studio RKA. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-arch-dark">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-arch-dark">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
