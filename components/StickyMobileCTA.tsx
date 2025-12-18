import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const StickyMobileCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after user scrolls past the main hero CTA (approx 500px)
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-wood-50 border-t border-wood-200 p-4 md:hidden z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] animation-slide-up">
      <a 
        href="#contact" 
        className="flex items-center justify-center w-full bg-wood-900 text-wood-50 font-bold py-3 rounded-sm shadow-md active:scale-95 transition-transform"
      >
        Get a Free Quote <ArrowRight size={18} className="ml-2" />
      </a>
    </div>
  );
};

export default StickyMobileCTA;