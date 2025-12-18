import React from 'react';
import { Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-wood-300 text-wood-900 py-12 border-t border-wood-400">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-serif font-bold text-wood-900 mb-4">3dmodeling.ca</h3>
            <p className="max-w-sm text-wood-800 font-medium">
              Toronto-based premier architectural visualization studio serving clients globally. We help you sell the dream before the ground is broken.
            </p>
          </div>
          
          <div>
            <h4 className="text-wood-900 font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-wood-800">
              <li><a href="#" className="hover:text-wood-600 transition-colors">Exterior Rendering</a></li>
              <li><a href="#" className="hover:text-wood-600 transition-colors">Interior Design 3D</a></li>
              <li><a href="#" className="hover:text-wood-600 transition-colors">360 Virtual Tours</a></li>
              <li><a href="#" className="hover:text-wood-600 transition-colors">Floor Plans</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-wood-900 font-bold mb-4">Connect</h4>
            <div className="flex space-x-4 text-wood-800">
              <a href="#" className="hover:text-wood-600 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-wood-600 transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-wood-600 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-wood-400 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-wood-700">
          <p>&copy; {new Date().getFullYear()} 3dmodeling.ca. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-wood-900">Privacy Policy</a>
            <a href="#" className="hover:text-wood-900">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;