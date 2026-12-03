
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { ThemeToggle } from '@/components/ui/theme-toggle';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isWorksOpen, setIsWorksOpen] = useState(false);
  const location = useLocation();
  const isMobile = useIsMobile();
  
  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setIsWorksOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-arch-background/90 backdrop-blur-sm border-b border-arch-lines/10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="z-50">
          <div className="font-medium text-lg md:text-xl tracking-wide">
            <span className="font-semibold">RK</span> <span className="font-light">Architects</span>
          </div>
        </Link>
        
        {/* Mobile Menu Button */}
        {isMobile && (
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <button 
              className="z-50 p-2" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-6 flex flex-col gap-1.5">
                <span className={`block h-0.5 bg-arch-dark transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block h-0.5 bg-arch-dark transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block h-0.5 bg-arch-dark transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        )}
        
        {/* Desktop Navigation */}
        {!isMobile && (
          <nav className="flex items-center gap-8">
            <Link to="/" className={`menu-link text-sm uppercase ${isActive('/') ? 'active' : ''}`}>
              Home
            </Link>
            <Link to="/about" className={`menu-link text-sm uppercase ${isActive('/about') ? 'active' : ''}`}>
              About
            </Link>
            
            {/* Works Dropdown */}
            <div className="relative">
              <button
                className={`menu-link text-sm uppercase flex items-center gap-1 ${location.pathname.includes('/works') ? 'active' : ''}`}
                onClick={() => setIsWorksOpen(!isWorksOpen)}
              >
                Works <ChevronDown size={14} className={`transition-transform duration-300 ${isWorksOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isWorksOpen && (
                <div className="absolute top-full left-0 mt-2 bg-arch-background border border-arch-lines/10 shadow-md py-2 min-w-32 animate-fade-in">
                  <Link to="/works" className="block px-4 py-1.5 text-sm hover:bg-arch-lines/5">
                    All Projects
                  </Link>
                  <Link to="/works/houses" className="block px-4 py-1.5 text-sm hover:bg-arch-lines/5">
                    Houses
                  </Link>
                  <Link to="/works/offices" className="block px-4 py-1.5 text-sm hover:bg-arch-lines/5">
                    Offices
                  </Link>
                  <Link to="/works/apartments" className="block px-4 py-1.5 text-sm hover:bg-arch-lines/5">
                    Apartments
                  </Link>
                  <Link to="/works/masterplans" className="block px-4 py-1.5 text-sm hover:bg-arch-lines/5">
                    Master Plans
                  </Link>
                </div>
              )}
            </div>
            
            <Link to="/team" className={`menu-link text-sm uppercase ${isActive('/team') ? 'active' : ''}`}>
              Team
            </Link>
            <Link to="/contact" className={`menu-link text-sm uppercase ${isActive('/contact') ? 'active' : ''}`}>
              Contact
            </Link>
            <Link to="/instagram" className={`menu-link text-sm uppercase ${isActive('/instagram') ? 'active' : ''}`}>
              Instagram
            </Link>
            
            {/* Theme Toggle */}
            <ThemeToggle />
          </nav>
        )}

        {/* Mobile Menu Overlay */}
        {isMobile && (
          <div 
            className={`fixed inset-0 bg-arch-background z-40 transition-all duration-300 ${
              isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div className="flex flex-col items-center justify-center h-full gap-6 pt-16">
              <Link to="/" className={`text-lg uppercase ${isActive('/') ? 'font-medium' : ''}`}>
                Home
              </Link>
              <Link to="/about" className={`text-lg uppercase ${isActive('/about') ? 'font-medium' : ''}`}>
                About
              </Link>
              
              {/* Works Dropdown for Mobile */}
              <div className="flex flex-col items-center">
                <button
                  className="text-lg uppercase flex items-center gap-1"
                  onClick={() => setIsWorksOpen(!isWorksOpen)}
                >
                  Works <ChevronDown size={16} className={`transition-transform duration-300 ${isWorksOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isWorksOpen && (
                  <div className="flex flex-col items-center mt-3 space-y-3 animate-fade-in">
                    <Link to="/works" className="text-base">
                      All Projects
                    </Link>
                    <Link to="/works/houses" className="text-base">
                      Houses
                    </Link>
                    <Link to="/works/offices" className="text-base">
                      Offices
                    </Link>
                    <Link to="/works/apartments" className="text-base">
                      Apartments
                    </Link>
                    <Link to="/works/masterplans" className="text-base">
                      Master Plans
                    </Link>
                  </div>
                )}
              </div>
              
              <Link to="/team" className={`text-lg uppercase ${isActive('/team') ? 'font-medium' : ''}`}>
                Team
              </Link>
              <Link to="/contact" className={`text-lg uppercase ${isActive('/contact') ? 'font-medium' : ''}`}>
                Contact
              </Link>
              <Link to="/instagram" className={`text-lg uppercase ${isActive('/instagram') ? 'font-medium' : ''}`}>
                Instagram
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
