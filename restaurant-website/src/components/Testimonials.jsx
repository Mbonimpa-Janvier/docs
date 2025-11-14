import { testimonials } from '../data/menuData';

const Testimonials = () => {
  const renderStars = (rating) => {
    return [...Array(rating)].map((_, index) => (
      <span key={index} className="text-secondary text-xl">
        ★
      </span>
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="section-subtitle">Testimonials</p>
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Don't just take our word for it - hear from our valued customers about their
            dining experiences at Delicious.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="card p-8 relative"
            >
              {/* Quote Icon */}
              <div className="text-6xl text-primary/20 absolute top-4 right-4 font-serif">
                "
              </div>

              {/* Customer Image */}
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4 border-4 border-primary/20"
                />
                <div>
                  <h4 className="font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex mb-4">{renderStars(testimonial.rating)}</div>

              {/* Testimonial Text */}
              <p className="text-gray-600 italic leading-relaxed">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="p-6">
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">4.9</h3>
            <p className="text-gray-600">Average Rating</p>
          </div>
          <div className="p-6">
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">500+</h3>
            <p className="text-gray-600">Reviews</p>
          </div>
          <div className="p-6">
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">98%</h3>
            <p className="text-gray-600">Satisfaction</p>
          </div>
          <div className="p-6">
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">2k+</h3>
            <p className="text-gray-600">Happy Diners</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
