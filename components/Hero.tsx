import React from 'react';
import { ArrowRight, MapPin, Star, TrendingUp } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center pt-24 pb-12 md:pt-20 md:pb-0 overflow-hidden bg-wood-200">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Text Content */}
        <div className="order-1 md:order-1 space-y-6 md:space-y-8 text-center md:text-left">
          
          <div className="inline-flex items-center space-x-2 bg-wood-50 px-3 py-1.5 md:px-4 md:py-2 rounded-full text-wood-800 font-bold text-xs md:text-sm border border-wood-300 shadow-sm mx-auto md:mx-0">
            <MapPin size={14} className="md:w-4 md:h-4 text-wood-600" />
            <span className="tracking-wide uppercase text-[10px] md:text-xs">Toronto Studio • Global Delivery</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-wood-900 leading-[1.1]">
            Sell The Dream <br/>
            <span className="text-wood-600 italic">Before</span> It’s Built.
          </h1>
          
          <p className="text-base md:text-lg text-wood-800 max-w-lg leading-relaxed font-medium mx-auto md:mx-0">
            High-converting 3D architectural visualization. We turn blueprints into pre-construction sales and planning approvals for developers worldwide.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="#contact" 
              className="bg-wood-400 text-wood-900 px-8 py-4 rounded-sm hover:bg-wood-300 transition-colors font-bold flex items-center justify-center gap-2 text-lg shadow-md w-full sm:w-auto active:translate-y-0.5"
            >
              Get a Quote in 4 Hours <ArrowRight size={20} />
            </a>
            <a 
              href="#portfolio" 
              className="bg-transparent border-2 border-wood-900 text-wood-900 px-8 py-4 rounded-sm hover:bg-wood-100 transition-colors font-bold flex items-center justify-center text-lg w-full sm:w-auto"
            >
              See Our Work
            </a>
          </div>
          
          <div className="pt-4 md:pt-8 flex flex-wrap items-center justify-center md:justify-start gap-6 md:gap-8 text-wood-800 text-sm">
            <div className="flex items-center space-x-2 bg-wood-100/50 px-3 py-2 rounded-lg backdrop-blur-sm border border-wood-200/50">
               <div className="flex text-wood-600"><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /></div>
               <span className="font-bold">5.0 Rating</span>
            </div>
             <div className="flex items-center space-x-2">
              <div className="bg-wood-300 p-1.5 rounded-full"><TrendingUp size={16} className="text-wood-900"/></div>
              <div className="flex flex-col">
                <span className="font-bold text-lg md:text-xl font-serif leading-none">$500M+</span>
                <span className="leading-none text-[10px] md:text-xs uppercase tracking-wider opacity-80">Real Estate Visualized</span>
              </div>
            </div>
          </div>
        </div>

        {/* Image Content */}
        <div className="order-2 md:order-2 relative mt-8 md:mt-0">
          <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl border-4 border-wood-50">
            <img 
              src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=800" 
              alt="Luxury Condo Interior Rendering" 
              className="w-full h-[400px] md:h-[600px] object-cover hover:scale-105 transition-transform duration-1000"
              loading="eager"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 md:w-64 md:h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-60 animate-pulse"></div>
          <div className="absolute -top-10 -left-10 w-48 h-48 md:w-72 md:h-72 bg-wood-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;