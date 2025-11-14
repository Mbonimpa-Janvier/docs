import React from 'react';

const Section = ({ children, id, className = '', bgColor = 'bg-white' }) => {
  return (
    <section id={id} className={`py-16 md:py-24 ${bgColor} ${className}`}>
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
};

export default Section;
