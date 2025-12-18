import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', href: '#portfolio' },
    { name: 'Expertise', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-wood-100/95 backdrop-blur-sm shadow-md py-3 md:py-4' : 'bg-transparent py-4 md:py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-xl md:text-2xl font-serif font-bold text-wood-900 tracking-tight z-50 relative">
          3dmodeling<span className="text-wood-600">.ca</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-wood-900 hover:text-wood-600 font-medium transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-4">
             <a href="tel:+14165550123" className="text-wood-900 font-medium flex items-center gap-2 hover:text-wood-600">
                <Phone size={18} />
                <span className="hidden lg:inline">(416) 555-0123</span>
             </a>
             <a 
               href="#contact" 
               className="bg-wood-400 text-wood-900 px-6 py-2.5 rounded-sm hover:bg-wood-300 transition-colors font-bold shadow-sm active:translate-y-0.5"
             >
               Get Free Quote
             </a>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-wood-900 z-50 relative p-2 -mr-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-wood-100 z-40 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col justify-center px-8 space-y-8 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-wood-900 text-2xl font-serif font-bold border-b border-wood-200 pb-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
           <a 
            href="#contact" 
            className="bg-wood-400 text-center text-wood-900 w-full py-4 rounded-sm hover:bg-wood-300 transition-colors font-bold text-lg mt-4 shadow-md"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Get Free Quote
          </a>
          <a href="tel:+14165550123" className="flex items-center justify-center gap-2 text-wood-700 font-medium">
             <Phone size={20} /> (416) 555-0123
          </a>
      </div>
    </header>
  );
};

export default Header;