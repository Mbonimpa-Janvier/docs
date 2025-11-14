import React from 'react';
import Section from './Section';
import SectionTitle from './SectionTitle';
import Button from './Button';

const About = () => {
  return (
    <Section id="about" bgColor="bg-gray-50">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Image Side */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="h-64 bg-gradient-to-br from-primary/20 to-primary/40 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600" 
                  alt="Restaurant interior" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/40 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600" 
                  alt="Chef cooking" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/40 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600" 
                  alt="Food plating" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="h-64 bg-gradient-to-br from-primary/20 to-primary/40 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600" 
                  alt="Restaurant ambiance" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
          {/* Experience Badge */}
          <div className="absolute -bottom-6 -right-6 bg-primary text-secondary p-8 rounded-lg shadow-xl">
            <div className="text-center">
              <p className="text-4xl font-bold">25+</p>
              <p className="text-sm font-semibold">Years Experience</p>
            </div>
          </div>
        </div>

        {/* Content Side */}
        <div>
          <SectionTitle 
            subtitle="Our Story" 
            title="Crafting Culinary Excellence Since 1998" 
            centered={false}
          />
          <p className="text-gray-600 mb-4 leading-relaxed">
            At Resto, we believe that great food is an art form. For over two decades, we've been 
            dedicated to creating unforgettable dining experiences that combine traditional techniques 
            with innovative flavors.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Our passionate team of chefs sources only the finest local and seasonal ingredients to 
            craft dishes that not only taste exceptional but also tell a story. Every plate that 
            leaves our kitchen is a testament to our commitment to quality and excellence.
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="flex items-start space-x-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-secondary mb-1">Fresh Ingredients</h4>
                <p className="text-sm text-gray-600">Locally sourced daily</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-secondary mb-1">Expert Chefs</h4>
                <p className="text-sm text-gray-600">Award-winning team</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-secondary mb-1">Cozy Ambiance</h4>
                <p className="text-sm text-gray-600">Perfect atmosphere</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-secondary mb-1">Premium Service</h4>
                <p className="text-sm text-gray-600">Exceptional hospitality</p>
              </div>
            </div>
          </div>

          <Button variant="primary" onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}>
            Explore Our Menu
          </Button>
        </div>
      </div>
    </Section>
  );
};

export default About;
