import React from 'react';
import { ProjectType } from '../types';

const projects: ProjectType[] = [
  { 
    id: 1, 
    title: "The Annex Victorian Reno", 
    category: "Exterior", 
    location: "Toronto, ON", 
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    id: 2, 
    title: "King West Condo Loft", 
    category: "Interior", 
    location: "Toronto, ON", 
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    id: 3, 
    title: "Oakville Custom Build", 
    category: "Exterior", 
    location: "Oakville, ON", 
    image: "https://images.unsplash.com/photo-1600596542815-bfad4c1539a9?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    id: 4, 
    title: "Leslieville Townhouse", 
    category: "Interior", 
    location: "Toronto, ON", 
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    id: 5, 
    title: "North York Plaza", 
    category: "Commercial", 
    location: "North York, ON", 
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    id: 6, 
    title: "Muskoka Cottage", 
    category: "Exterior", 
    location: "Muskoka, ON", 
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=800" 
  },
];

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-16 md:py-24 bg-wood-200">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="text-center md:text-left w-full md:w-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-wood-900 mb-4">Featured Projects</h2>
            <p className="text-wood-800 max-w-lg font-medium mx-auto md:mx-0">
              Explore our gallery of recent renderings across the Greater Toronto Area. From heritage restorations to ultra-modern condos.
            </p>
          </div>
          <a href="#contact" className="hidden md:block text-wood-900 font-bold hover:text-wood-600 underline underline-offset-4 mt-4 md:mt-0">
            View All Projects
          </a>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {projects.map((project) => (
            <div key={project.id} className="break-inside-avoid group relative overflow-hidden rounded-sm shadow-md bg-white">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-auto transform transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wood-600/90 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-wood-100 text-xs tracking-widest uppercase mb-1">{project.category}</span>
                <h3 className="text-white font-serif text-xl">{project.title}</h3>
                <p className="text-wood-200 text-sm mt-1">{project.location}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
            <a href="#contact" className="text-wood-900 font-bold hover:text-wood-600 underline underline-offset-4">
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;