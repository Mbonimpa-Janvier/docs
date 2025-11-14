import React from 'react';
import Section from './Section';
import SectionTitle from './SectionTitle';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Food Critic',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
      rating: 5,
      text: 'An absolutely phenomenal dining experience! The attention to detail in every dish is remarkable. The ambiance is perfect for both intimate dinners and celebrations.',
    },
    {
      id: 2,
      name: 'Michael Brown',
      role: 'Regular Customer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      rating: 5,
      text: 'Resto has become my go-to restaurant for special occasions. The service is impeccable, and the food never disappoints. Highly recommend the tasting menu!',
    },
    {
      id: 3,
      name: 'Emily Davis',
      role: 'Travel Blogger',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
      rating: 5,
      text: "I've dined at restaurants worldwide, and Resto stands out as one of the finest. The fusion of flavors and presentation is truly world-class.",
    },
    {
      id: 4,
      name: 'David Wilson',
      role: 'Business Executive',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
      rating: 5,
      text: 'Perfect venue for business dinners. The private dining area is excellent, and the staff ensures everything runs smoothly. Outstanding quality!',
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      role: 'Food Enthusiast',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
      rating: 5,
      text: 'Every visit is a culinary adventure. The seasonal menu keeps things fresh and exciting. The wine pairing recommendations are always spot-on!',
    },
    {
      id: 6,
      name: 'Robert Taylor',
      role: 'Chef',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200',
      rating: 5,
      text: 'As a fellow chef, I appreciate the craftsmanship that goes into each dish. The technique, flavor balance, and presentation are all exceptional.',
    },
  ];

  return (
    <Section id="testimonials" bgColor="bg-white">
      <SectionTitle 
        subtitle="Testimonials" 
        title="What Our Guests Say" 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="bg-gray-50 rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
          >
            {/* Stars */}
            <div className="flex mb-4">
              {[...Array(testimonial.rating)].map((_, index) => (
                <svg
                  key={index}
                  className="w-5 h-5 text-primary"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Quote */}
            <p className="text-gray-600 mb-6 leading-relaxed italic">
              "{testimonial.text}"
            </p>

            {/* Author */}
            <div className="flex items-center">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full object-cover mr-4"
              />
              <div>
                <h4 className="font-semibold text-secondary">{testimonial.name}</h4>
                <p className="text-sm text-primary">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="text-center">
          <p className="text-4xl md:text-5xl font-bold text-primary mb-2">500+</p>
          <p className="text-gray-600 font-semibold">Happy Customers</p>
        </div>
        <div className="text-center">
          <p className="text-4xl md:text-5xl font-bold text-primary mb-2">4.9</p>
          <p className="text-gray-600 font-semibold">Average Rating</p>
        </div>
        <div className="text-center">
          <p className="text-4xl md:text-5xl font-bold text-primary mb-2">25+</p>
          <p className="text-gray-600 font-semibold">Years Experience</p>
        </div>
        <div className="text-center">
          <p className="text-4xl md:text-5xl font-bold text-primary mb-2">50+</p>
          <p className="text-gray-600 font-semibold">Menu Items</p>
        </div>
      </div>
    </Section>
  );
};

export default Testimonials;
