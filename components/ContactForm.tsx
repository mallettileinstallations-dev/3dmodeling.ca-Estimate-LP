import React, { useState } from 'react';
import { Send, Sparkles, Loader2, CheckCircle, Clock, ShieldCheck } from 'lucide-react';
import { enhanceProjectBrief } from '../services/geminiService';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: ''
  });
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isEnhanced, setIsEnhanced] = useState(false);

  const handleEnhance = async () => {
    if (!formData.description) return;
    setIsEnhancing(true);
    const improvedText = await enhanceProjectBrief(formData.description);
    if (improvedText) {
      setFormData(prev => ({ ...prev, description: improvedText }));
      setIsEnhanced(true);
      setTimeout(() => setIsEnhanced(false), 3000);
    }
    setIsEnhancing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thanks for your inquiry! We'll be in touch shortly.");
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-wood-300 text-wood-900 rounded-lg md:rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          {/* Info Side */}
          <div className="lg:w-2/5 p-8 md:p-12 bg-wood-400 relative overflow-hidden flex flex-col justify-between">
            <div className="relative z-10">
              <span className="text-wood-800 font-bold tracking-widest uppercase text-xs mb-2 block opacity-70">Start Your Project</span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold mb-6 text-wood-900 leading-tight">Ready to Visualize Your Next Masterpiece?</h2>
              <p className="text-wood-900 mb-8 leading-relaxed font-medium">
                Fill out the form to get a detailed proposal. We value your time.
              </p>
              
              <div className="space-y-6 mt-8">
                <div className="flex items-start gap-4">
                  <div className="bg-wood-300 p-2 rounded-full"><Clock size={20} className="text-wood-800"/></div>
                  <div>
                    <h4 className="font-bold text-wood-900">Fast Proposals</h4>
                    <p className="text-wood-800 text-sm">Get a custom quote within 4 business hours.</p>
                  </div>
                </div>
                 <div className="flex items-start gap-4">
                  <div className="bg-wood-300 p-2 rounded-full"><ShieldCheck size={20} className="text-wood-800"/></div>
                  <div>
                    <h4 className="font-bold text-wood-900">Privacy Guaranteed</h4>
                    <p className="text-wood-800 text-sm">We sign NDAs for all unreleased developments.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-12">
               <h4 className="font-bold text-wood-900 uppercase tracking-widest text-xs mb-2">Toronto Studio</h4>
               <p className="text-wood-800 font-serif text-lg">123 King Street West, Toronto</p>
               <p className="text-wood-800 mt-1">hello@3dmodeling.ca</p>
            </div>
            
            {/* Texture overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-6 md:p-12 bg-white text-wood-900">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-wood-800 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    id="name"
                    required
                    className="w-full px-4 py-3 bg-wood-50 border border-wood-200 rounded-sm focus:ring-2 focus:ring-wood-400 focus:border-transparent transition-all outline-none text-base"
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-wood-800 mb-1">Work Email</label>
                  <input 
                    type="email" 
                    id="email"
                    required
                    className="w-full px-4 py-3 bg-wood-50 border border-wood-200 rounded-sm focus:ring-2 focus:ring-wood-400 focus:border-transparent transition-all outline-none text-base"
                    placeholder="jane@company.com"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-wood-800 mb-1">Phone Number (Optional)</label>
                <input 
                  type="tel" 
                  id="phone"
                  className="w-full px-4 py-3 bg-wood-50 border border-wood-200 rounded-sm focus:ring-2 focus:ring-wood-400 focus:border-transparent transition-all outline-none text-base"
                  placeholder="(416) 555-0123"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="description" className="block text-sm font-bold text-wood-800">Project Details</label>
                  
                  {/* AI Feature */}
                  <button
                    type="button"
                    onClick={handleEnhance}
                    disabled={isEnhancing || !formData.description}
                    className="text-xs flex items-center gap-1 text-wood-700 hover:text-wood-900 disabled:opacity-50 transition-colors bg-wood-100 px-3 py-1.5 rounded-full border border-wood-200 group"
                    title="Use AI to polish your project brief"
                  >
                    {isEnhancing ? (
                      <><Loader2 size={12} className="animate-spin" /> Enhancing...</>
                    ) : isEnhanced ? (
                       <><CheckCircle size={12} className="text-green-600" /> Professionalized!</>
                    ) : (
                      <><Sparkles size={12} className="text-wood-500 group-hover:text-wood-700" /> Rewrite with AI</>
                    )}
                  </button>
                </div>
                
                <textarea 
                  id="description"
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-wood-50 border border-wood-200 rounded-sm focus:ring-2 focus:ring-wood-400 focus:border-transparent transition-all outline-none text-base"
                  placeholder="Tell us about your project type, scale, and deadline..."
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                ></textarea>
                <p className="text-xs text-wood-500 mt-2 text-right">Try the AI button to turn rough notes into a pro brief.</p>
              </div>

              <button 
                type="submit" 
                className="w-full bg-wood-400 text-wood-900 font-bold py-4 rounded-sm hover:bg-wood-300 transition-colors flex items-center justify-center gap-2 shadow-md text-lg active:scale-[0.99] transform duration-150"
              >
                Get My Free Quote <Send size={18} />
              </button>
              <p className="text-center text-xs text-wood-500 mt-4">No obligation. 100% free consultation.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;