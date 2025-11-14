import React from 'react';
import Button from './Button';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/95 to-secondary/80 z-10"></div>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920')] bg-cover bg-center"></div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 md:px-6 lg:px-8 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-primary text-lg md:text-xl font-semibold mb-4 animate-fade-in">
            Welcome to Resto
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Experience Fine Dining
            <span className="block text-primary mt-2">At Its Best</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Indulge in exquisite flavors crafted by our master chefs using the finest ingredients. 
            Every dish tells a story of passion and perfection.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="primary" onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}>
              View Menu
            </Button>
            <Button variant="secondary" onClick={() => document.getElementById('reservation').scrollIntoView({ behavior: 'smooth' })}>
              Book a Table
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
