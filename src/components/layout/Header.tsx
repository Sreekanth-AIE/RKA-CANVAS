import { useState, useEffect, type PointerEvent as ReactPointerEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { categories, site } from 'virtual:content';
import Logo from '@/components/Logo';
import ThemeToggle from '@/components/ThemeToggle';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isWorksOpen, setIsWorksOpen] = useState(false);
  const location = useLocation();
  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setIsWorksOpen(false);
  }, [location.pathname]);

  // Close the Works list with Escape or a click anywhere else
  useEffect(() => {
    if (!isWorksOpen) return;
    const closeOutside = (e: PointerEvent) => {
      if (!(e.target as Element).closest('[data-works-menu]')) setIsWorksOpen(false);
    };
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsWorksOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isWorksOpen]);

  // With a mouse the Works list opens when pointing at it, and a click on the word opens the Works page.
  // A finger can't point, so there the first tap opens the list and the list leads to the page.
  const pointAtWorks = (e: ReactPointerEvent, open: boolean) => {
    if (e.pointerType === 'mouse') setIsWorksOpen(open);
  };

  // The page behind the open phone menu doesn't scroll
  useEffect(() => {
    document.body.classList.toggle('max-md:overflow-hidden', isMenuOpen);
    return () => document.body.classList.remove('max-md:overflow-hidden');
  }, [isMenuOpen]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
    <header className="fixed top-0 left-0 right-0 z-50 bg-arch-background/90 backdrop-blur-sm border-b border-arch-lines/10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" aria-label={site.name} className="z-50 flex flex-col lg:flex-row lg:items-center gap-1.5 lg:gap-4">
          <Logo height={16} className="lg:hidden" />
          <Logo height={24} className="hidden lg:block" />
          <span className="text-xs lg:text-lg tracking-wide whitespace-nowrap leading-none">
            <span className="font-semibold">Ravi Kumbham</span> <span className="font-light">Architects</span>
          </span>
        </Link>
        
        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-4">
          <ThemeToggle />
          <button 
            className="z-50 p-2" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`block h-0.5 bg-arch-dark transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block h-0.5 bg-arch-dark transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block h-0.5 bg-arch-dark transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-8">
          <Link to="/" className={`menu-link text-sm uppercase ${isActive('/') ? 'active' : ''}`}>
            Home
          </Link>
          <Link to="/about" className={`menu-link text-sm uppercase ${isActive('/about') ? 'active' : ''}`}>
            About
          </Link>
          
          {/* Works Dropdown */}
          <div
            className="relative"
            data-works-menu
            onPointerEnter={e => pointAtWorks(e, true)}
            onPointerLeave={e => pointAtWorks(e, false)}
          >
            <Link
              to="/works"
              className={`menu-link text-sm uppercase flex items-center gap-1 ${(location.pathname.startsWith('/works') || location.pathname.startsWith('/projects')) ? 'active' : ''}`}
              onClick={e => {
                if ((e.nativeEvent as PointerEvent).pointerType !== 'touch') return;
                e.preventDefault();
                setIsWorksOpen(!isWorksOpen);
              }}
              onKeyDown={e => {
                if (e.key !== 'ArrowDown') return;
                e.preventDefault();
                setIsWorksOpen(true);
              }}
              aria-expanded={isWorksOpen}
            >
              Works <ChevronDown size={14} className={`transition-transform duration-300 ${isWorksOpen ? 'rotate-180' : ''}`} />
            </Link>
            
            {isWorksOpen && (
              // The space above the list belongs to it, so the list stays open while the mouse crosses it.
              <div className="absolute top-full left-0 pt-2 animate-fade-in">
                <div className="bg-arch-background border border-arch-lines/10 shadow-md py-2 whitespace-nowrap">
                  <Link to="/works" className="block px-4 py-1.5 text-sm hover:bg-arch-lines/5">
                    View works
                  </Link>
                  {categories.map(c => (
                    <Link key={c.slug} to={`/works/${c.slug}`} className="block px-4 py-1.5 text-sm hover:bg-arch-lines/5">
                      {c.label}
                    </Link>
                  ))}
                </div>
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
      </div>
    </header>
      {/* Mobile menu: a floating "liquid glass" panel (see .liquid-glass in index.css).
          Outside <header> so it can sit over the page. Tapping outside the panel closes it. */}
      <div
        className={`md:hidden fixed inset-0 z-40 transition-[opacity,visibility] duration-300 ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none invisible'
        }`}
        onClick={() => setIsMenuOpen(false)}
      >
        <div
          className={`liquid-glass absolute top-[72px] left-3 right-3 rounded-[28px] flex flex-col items-center gap-6 py-10 transition-transform duration-300 ${
            isMenuOpen ? 'scale-100 translate-y-0' : 'scale-95 -translate-y-2'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <Link to="/" className={`text-lg uppercase ${isActive('/') ? 'font-medium' : ''}`}>
            Home
          </Link>
          <Link to="/about" className={`text-lg uppercase ${isActive('/about') ? 'font-medium' : ''}`}>
            About
          </Link>
          
          {/* Works Dropdown for Mobile */}
          <div className="flex flex-col items-center" data-works-menu>
            <button
              className="text-lg uppercase flex items-center gap-1"
              onClick={() => setIsWorksOpen(!isWorksOpen)}
              aria-expanded={isWorksOpen}
            >
              Works <ChevronDown size={16} className={`transition-transform duration-300 ${isWorksOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isWorksOpen && (
              <div className="flex flex-col items-center mt-3 space-y-3 animate-fade-in">
                <Link to="/works" className="text-base">
                  View works
                </Link>
                {categories.map(c => (
                  <Link key={c.slug} to={`/works/${c.slug}`} className="text-base">
                    {c.label}
                  </Link>
                ))}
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
    </>
  );
};

export default Header;
