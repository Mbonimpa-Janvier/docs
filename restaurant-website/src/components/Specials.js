import React from 'react';
import Section from './Section';
import SectionTitle from './SectionTitle';
import Button from './Button';

const Specials = () => {
  const specials = [
    {
      id: 1,
      name: "Chef's Special Tasting Menu",
      description: 'A curated 7-course journey through our finest creations',
      price: '$85',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
      features: ['7 Courses', 'Wine Pairing', 'Chef Selection'],
    },
    {
      id: 2,
      name: 'Seafood Extravaganza',
      description: 'Fresh catch of the day with premium shellfish selection',
      price: '$65',
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800',
      features: ['Fresh Daily', 'Premium Quality', 'Signature Sauce'],
    },
    {
      id: 3,
      name: 'Wagyu Beef Experience',
      description: 'Premium Japanese Wagyu beef cooked to perfection',
      price: '$95',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800',
      features: ['A5 Grade', 'Truffle Butter', 'Side Selection'],
    },
  ];

  return (
    <Section id="specials" bgColor="bg-gradient-to-br from-gray-900 to-secondary">
      <SectionTitle 
        subtitle="Today's Specials" 
        title={<span className="text-white">Featured Dishes</span>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {specials.map((special) => (
          <div
            key={special.id}
            className="group relative bg-white rounded-2xl overflow-hidden shadow-2xl hover:shadow-primary/20 transition-all duration-500 transform hover:-translate-y-3"
          >
            {/* Image */}
            <div className="relative h-72 overflow-hidden">
              <img
                src={special.image}
                alt={special.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              
              {/* Price Badge */}
              <div className="absolute top-4 right-4 bg-primary text-secondary px-6 py-3 rounded-full font-bold text-lg shadow-xl">
                {special.price}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-2xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors duration-300">
                {special.name}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {special.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-6">
                {special.features.map((feature, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <Button 
                variant="primary" 
                className="w-full"
                onClick={() => document.getElementById('reservation').scrollIntoView({ behavior: 'smooth' })}
              >
                Reserve Now
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="mt-16 text-center">
        <p className="text-gray-300 text-lg mb-6">
          Limited availability. Book your table today to experience these exclusive dishes.
        </p>
        <Button 
          variant="secondary" 
          onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}
        >
          View Full Menu
        </Button>
      </div>
    </Section>
  );
};

export default Specials;
