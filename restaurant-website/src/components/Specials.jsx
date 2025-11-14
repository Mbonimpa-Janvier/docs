const Specials = () => {
  const specialDishes = [
    {
      id: 1,
      name: "Chef's Special Ribeye",
      description: 'Premium aged ribeye steak with truffle butter and roasted vegetables',
      price: '$42.99',
      image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=600&h=400&fit=crop',
      badge: "Chef's Choice",
    },
    {
      id: 2,
      name: 'Lobster Thermidor',
      description: 'Fresh lobster in creamy white wine sauce with parmesan crust',
      price: '$38.99',
      image: 'https://images.unsplash.com/photo-1626074353765-517a0ae5e6c7?w=600&h=400&fit=crop',
      badge: 'Signature Dish',
    },
    {
      id: 3,
      name: 'Truffle Risotto',
      description: 'Creamy arborio rice with black truffle and wild mushrooms',
      price: '$28.99',
      image: 'https://images.unsplash.com/photo-1476124369491-c4687c7d5a80?w=600&h=400&fit=crop',
      badge: 'Popular',
    },
  ];

  return (
    <section id="specials" className="py-20 bg-dark text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-secondary text-lg font-semibold mb-2 uppercase tracking-wider">
            Today's Specials
          </p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Signature Dishes
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mt-4">
            Exclusive dishes crafted by our master chefs, available for a limited time.
            Don't miss these extraordinary culinary creations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {specialDishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 border border-white/10"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {dish.badge}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-2xl font-serif font-bold">{dish.name}</h3>
                  <span className="text-secondary font-bold text-xl">{dish.price}</span>
                </div>
                <p className="text-gray-300 mb-6">{dish.description}</p>
                <button className="w-full btn-primary">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-primary/10 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 md:p-12">
          <h3 className="text-3xl font-serif font-bold mb-4">
            Looking for Something Special?
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Our chefs can create custom dishes tailored to your preferences and dietary
            requirements. Contact us to discuss your special requests.
          </p>
          <button className="btn-secondary">
            Contact Chef
          </button>
        </div>
      </div>
    </section>
  );
};

export default Specials;
