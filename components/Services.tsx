import React from 'react';
import { Home, Building2, Box, Move3d, ArrowRight } from 'lucide-react';
import { ServiceType } from '../types';

const services: ServiceType[] = [
  {
    title: "Exterior Visualization",
    description: "Secure planning approvals and ignite pre-construction interest. We create emotionally resonant facades that blend perfectly with local environments.",
    icon: <Building2 className="w-8 h-8 text-wood-600" />,
  },
  {
    title: "Interior Marketing 3D",
    description: "Sell the lifestyle before the drywall is up. Atmospheric lighting and premium styling that helps potential buyers imagine themselves living there.",
    icon: <Home className="w-8 h-8 text-wood-600" />,
  },
  {
    title: "Sales Floor Plans",
    description: "Convert browsing into understanding. Full-color, textured 2D & 3D plans that clarify layout and flow better than black-and-white CAD.",
    icon: <Box className="w-8 h-8 text-wood-600" />,
  },
  {
    title: "Immersive VR Tours",
    description: "The ultimate remote sales tool. Allow investors and buyers to walk through the property from anywhere in the world.",
    icon: <Move3d className="w-8 h-8 text-wood-600" />,
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="text-wood-500 font-bold tracking-widest uppercase text-xs">Our Expertise</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-wood-900 mb-4 mt-2">Everything You Need to Launch</h2>
          <p className="text-wood-700 font-medium">
             We don't just make images; we create marketing assets designed to shorten your sales cycle and impress stakeholders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="p-6 md:p-8 bg-wood-100 rounded-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-wood-200 group flex flex-col"
            >
              <div className="mb-6 bg-white p-4 inline-block rounded-full shadow-sm group-hover:bg-wood-200 transition-colors w-fit">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-wood-900 mb-3">{service.title}</h3>
              <p className="text-wood-700 text-sm leading-relaxed mb-6 flex-grow">{service.description}</p>
              
              <div className="flex items-center text-wood-900 font-bold text-sm group-hover:text-wood-600 transition-colors cursor-pointer">
                Learn more <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;