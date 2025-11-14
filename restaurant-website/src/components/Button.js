import React from 'react';

const Button = ({ children, variant = 'primary', onClick, className = '', type = 'button' }) => {
  const baseStyles = 'px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105';
  
  const variants = {
    primary: 'bg-primary text-secondary hover:bg-yellow-500 shadow-lg hover:shadow-xl',
    secondary: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-secondary',
    accent: 'bg-accent text-white hover:bg-red-600 shadow-lg hover:shadow-xl',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
