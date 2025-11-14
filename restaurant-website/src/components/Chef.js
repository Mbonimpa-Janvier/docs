import React from 'react';
import Section from './Section';
import SectionTitle from './SectionTitle';

const Chef = () => {
  const team = [
    {
      id: 1,
      name: 'Marco Rossi',
      role: 'Executive Chef',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400',
      specialty: 'Italian Cuisine',
    },
    {
      id: 2,
      name: 'Sophie Laurent',
      role: 'Pastry Chef',
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400',
      specialty: 'French Desserts',
    },
    {
      id: 3,
      name: 'James Chen',
      role: 'Sous Chef',
      image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=400',
      specialty: 'Asian Fusion',
    },
    {
      id: 4,
      name: 'Maria Garcia',
      role: 'Head Sommelier',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
      specialty: 'Wine Pairing',
    },
  ];

  return (
    <Section id="chef" bgColor="bg-gray-50">
      <SectionTitle 
        subtitle="Our Team" 
        title="Meet Our Master Chefs" 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {team.map((member) => (
          <div
            key={member.id}
            className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
          >
            {/* Image */}
            <div className="relative h-80 overflow-hidden">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent opacity-80"></div>
              
              {/* Overlay Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-primary font-semibold mb-2">{member.role}</p>
                <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Specialty: {member.specialty}
                </p>
              </div>
            </div>

            {/* Social Links (appears on hover) */}
            <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <a
                href="#"
                className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-300"
              >
                <span className="text-secondary text-xs font-bold">in</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-300"
              >
                <span className="text-secondary text-xs font-bold">ig</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Info */}
      <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-xl">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-4">
            Passion Meets Expertise
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Our culinary team brings together decades of experience from Michelin-starred restaurants 
            around the world. Each chef contributes their unique expertise and passion, creating a 
            harmonious blend of flavors and techniques that define the Resto experience.
          </p>
        </div>
      </div>
    </Section>
  );
};

export default Chef;
