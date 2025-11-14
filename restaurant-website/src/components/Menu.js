import React, { useState } from 'react';
import Section from './Section';
import SectionTitle from './SectionTitle';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'starters', name: 'Starters' },
    { id: 'mains', name: 'Main Course' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'drinks', name: 'Drinks' },
  ];

  const menuItems = [
    {
      id: 1,
      name: 'Caesar Salad',
      category: 'starters',
      price: '$12',
      description: 'Fresh romaine lettuce with parmesan and croutons',
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
    },
    {
      id: 2,
      name: 'Bruschetta',
      category: 'starters',
      price: '$10',
      description: 'Toasted bread with tomatoes, garlic, and basil',
      image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400',
    },
    {
      id: 3,
      name: 'Grilled Salmon',
      category: 'mains',
      price: '$28',
      description: 'Fresh Atlantic salmon with seasonal vegetables',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
    },
    {
      id: 4,
      name: 'Beef Tenderloin',
      category: 'mains',
      price: '$35',
      description: 'Premium beef with truffle mashed potatoes',
      image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400',
    },
    {
      id: 5,
      name: 'Pasta Carbonara',
      category: 'mains',
      price: '$22',
      description: 'Classic Italian pasta with bacon and cream',
      image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400',
    },
    {
      id: 6,
      name: 'Margherita Pizza',
      category: 'mains',
      price: '$18',
      description: 'Wood-fired pizza with fresh mozzarella and basil',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
    },
    {
      id: 7,
      name: 'Tiramisu',
      category: 'desserts',
      price: '$9',
      description: 'Classic Italian dessert with coffee and mascarpone',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
    },
    {
      id: 8,
      name: 'Chocolate Lava Cake',
      category: 'desserts',
      price: '$11',
      description: 'Warm chocolate cake with vanilla ice cream',
      image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400',
    },
    {
      id: 9,
      name: 'Fresh Lemonade',
      category: 'drinks',
      price: '$5',
      description: 'Homemade lemonade with fresh mint',
      image: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9d?w=400',
    },
    {
      id: 10,
      name: 'Espresso',
      category: 'drinks',
      price: '$4',
      description: 'Rich Italian espresso',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400',
    },
  ];

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <Section id="menu" bgColor="bg-white">
      <SectionTitle 
        subtitle="Our Menu" 
        title="Discover Our Delicious Offerings" 
      />

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
              activeCategory === category.id
                ? 'bg-primary text-secondary shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 right-4 bg-primary text-secondary px-4 py-2 rounded-full font-bold shadow-lg">
                {item.price}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-secondary mb-2 group-hover:text-primary transition-colors duration-300">
                {item.name}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Menu;
