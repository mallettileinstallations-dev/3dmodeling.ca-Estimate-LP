import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TestimonialType } from '../types';

const testimonials: TestimonialType[] = [
  {
    name: "Sarah Jenkins",
    role: "Senior Architect",
    company: "Jenkins & Co",
    quote: "The team at 3dmodeling.ca understood our vision immediately. The lighting in the renderings perfectly captured the morning sun in The Beaches.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "David Chen",
    role: "Property Developer",
    company: "Urban Rise NY",
    quote: "We used these renders for our pre-construction sales in our Brooklyn project. Fast turnaround and incredible quality. High ROI service.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "Elena Ross",
    role: "Interior Designer",
    company: "Studio Ross",
    quote: "Fast, professional, and locally based. Being able to meet in downtown Toronto to discuss the material palette was a game changer.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-wood-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 text-wood-200 opacity-20 transform -translate-x-1/4 -translate-y-1/4">
        <Quote size={400} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-wood-500 font-bold tracking-widest uppercase text-xs">Client Success</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-wood-900 mb-4 mt-2">Results That Speak</h2>
          <p className="text-wood-600 max-w-2xl mx-auto">
            From boutique firms to international developers, see why 80% of our business is repeat clients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-sm shadow-sm border border-wood-100 flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
              <div className="flex gap-1 text-wood-500 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-wood-800 italic mb-6 flex-grow leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-4 mt-auto border-t border-wood-100 pt-4">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-wood-200" />
                <div>
                  <div className="font-bold text-wood-900 text-sm">{t.name}</div>
                  <div className="text-wood-500 text-xs font-medium uppercase tracking-wide">{t.role}, {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;