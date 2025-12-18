import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import StickyMobileCTA from './components/StickyMobileCTA';

function App() {
  return (
    <div className="min-h-screen bg-wood-100">
      <Header />
      <main>
        <Hero />
        
        {/* Trusted By Strip */}
        <section className="bg-wood-900 py-10 border-b border-wood-800">
          <div className="container mx-auto px-6">
            <p className="text-center text-wood-400 text-xs font-bold tracking-widest uppercase mb-6 opacity-60">Trusted by Global Developers & Architects</p>
            <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               {/* Using text for logos to maintain aesthetic without needing external assets, styled to look like logos */}
               <span className="text-xl font-serif text-wood-200 font-bold tracking-tighter">URBAN<span className="font-sans font-light">CORE</span></span>
               <span className="text-xl font-sans text-wood-200 font-bold tracking-widest border-2 border-wood-200 px-2">MODULA</span>
               <span className="text-xl font-serif text-wood-200 italic font-bold">L&H Architects</span>
               <span className="text-xl font-sans text-wood-200 font-black tracking-tight">VANTAGE<span className="text-wood-500">.</span></span>
               <span className="text-xl font-serif text-wood-200 font-light">Studio <span className="font-bold">NINE</span></span>
            </div>
          </div>
        </section>

        <Services />
        
        {/* Why Choose Us / Local Focus Section */}
        <section id="process" className="py-16 md:py-24 bg-wood-300">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
              <div className="relative">
                 <div className="absolute -top-4 -left-4 w-20 h-20 bg-wood-400 rounded-full opacity-50 blur-2xl"></div>
                <img 
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800" 
                  alt="Architectural plans and zoning details" 
                  className="rounded-sm shadow-2xl border-4 border-wood-100 relative z-10 rotate-1 hover:rotate-0 transition-transform duration-500"
                />
              </div>
              <div>
                <span className="text-wood-800 font-bold tracking-widest uppercase text-xs">Our Advantage</span>
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-wood-900 mb-8 mt-2">Why We Win Reviews</h3>
                <div className="space-y-8">
                  <div className="flex gap-4 group">
                    <div className="bg-white p-3 h-fit rounded-sm shadow-sm text-wood-800 font-bold text-xl border border-wood-200 group-hover:bg-wood-900 group-hover:text-wood-50 transition-colors">01</div>
                    <div>
                      <h4 className="font-bold text-lg text-wood-900 mb-1">Bylaw-Ready Precision</h4>
                      <p className="text-wood-800 leading-relaxed">We don't just "make it look nice." We understand setbacks, angular planes, and density. Our visuals pass the scrutiny of Design Review Boards and City Planners.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 group">
                     <div className="bg-white p-3 h-fit rounded-sm shadow-sm text-wood-800 font-bold text-xl border border-wood-200 group-hover:bg-wood-900 group-hover:text-wood-50 transition-colors">02</div>
                    <div>
                      <h4 className="font-bold text-lg text-wood-900 mb-1">Physically Accurate Lighting</h4>
                      <p className="text-wood-800 leading-relaxed">Using local almanac data, we simulate exact sun angles for your specific latitude. A winter sunset in Toronto looks different than one in Miami. We nail it.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 group">
                     <div className="bg-white p-3 h-fit rounded-sm shadow-sm text-wood-800 font-bold text-xl border border-wood-200 group-hover:bg-wood-900 group-hover:text-wood-50 transition-colors">03</div>
                    <div>
                      <h4 className="font-bold text-lg text-wood-900 mb-1">Seamless Project Management</h4>
                      <p className="text-wood-800 leading-relaxed">Direct access to your project lead. No broken telephone. We use collaborative review tools to make revisions effortless and fast.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Portfolio />
        <div id="reviews">
           <Testimonials />
        </div>
        <ContactForm />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}

export default App;