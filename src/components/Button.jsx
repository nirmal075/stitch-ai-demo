import React from 'react';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, variant = 'primary', className, ...props }) => {
  const baseStyles = "px-6 py-3 rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2";

  const variants = {
    primary: "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20",
    secondary: "bg-accent-orange text-white hover:bg-accent-orange/90 shadow-lg shadow-accent-orange/20",
    outline: "border border-primary/30 text-primary hover:bg-primary/5",
    ghost: "text-primary hover:bg-primary/5",
    white: "bg-white text-primary hover:bg-background-light shadow-lg",
  };

  return (
    <button
      className={twMerge(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
