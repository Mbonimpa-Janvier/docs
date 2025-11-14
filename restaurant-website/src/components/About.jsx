const About = () => {
  const features = [
    {
      icon: '👨‍🍳',
      title: 'Expert Chefs',
      description: 'Our team of professional chefs brings years of culinary expertise',
    },
    {
      icon: '🥗',
      title: 'Fresh Ingredients',
      description: 'We use only the freshest, locally-sourced organic ingredients',
    },
    {
      icon: '⭐',
      title: 'Fine Dining',
      description: 'Experience elegant ambiance and exceptional service',
    },
    {
      icon: '🍷',
      title: 'Premium Selection',
      description: 'Curated wine list and signature cocktails to complement your meal',
    },
  ];

  return (
    <section id="about" className="py-20 bg-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="section-subtitle">About Us</p>
          <h2 className="section-title">Our Story & Passion</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            For over 20 years, we've been dedicated to creating unforgettable dining
            experiences that combine traditional recipes with modern culinary techniques.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop"
              alt="Restaurant Interior"
              className="rounded-2xl shadow-2xl"
            />
          </div>
          <div>
            <h3 className="text-3xl font-serif font-bold mb-6">
              Where Food Meets Artistry
            </h3>
            <p className="text-gray-600 mb-4">
              Our journey began with a simple vision: to create a place where people can
              gather, celebrate, and enjoy exceptional food in a warm and welcoming
              atmosphere.
            </p>
            <p className="text-gray-600 mb-6">
              Every dish we serve is a testament to our commitment to quality,
              creativity, and the art of fine dining. We believe that great food has the
              power to bring people together and create lasting memories.
            </p>
            <div className="flex gap-8">
              <div>
                <h4 className="text-4xl font-bold text-primary">20+</h4>
                <p className="text-gray-600">Years Experience</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-primary">50+</h4>
                <p className="text-gray-600">Menu Dishes</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-primary">1000+</h4>
                <p className="text-gray-600">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card p-8 text-center hover:bg-primary hover:text-white transition-colors"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
              <p className="text-sm opacity-80">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
