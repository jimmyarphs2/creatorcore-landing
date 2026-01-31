import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  size?: 'md' | 'lg' | 'xl';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  fullWidth = false,
  size = 'md'
}) => {
  const baseStyles = "font-bold transition-all duration-300 rounded shadow-lg transform hover:-translate-y-1 hover:shadow-xl flex items-center justify-center text-center";
  
  const variants = {
    primary: "bg-gradient-to-r from-wealth-gold to-yellow-600 text-wealth-900 border-none",
    secondary: "bg-wealth-700 text-white hover:bg-wealth-600",
    outline: "border-2 border-wealth-gold text-wealth-gold hover:bg-wealth-gold hover:text-wealth-900"
  };

  const sizes = {
    md: "py-3 px-6 text-base",
    lg: "py-4 px-8 text-lg",
    xl: "py-5 px-10 text-xl tracking-wide uppercase"
  };

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''}`}
    >
      {children}
    </button>
  );
};
