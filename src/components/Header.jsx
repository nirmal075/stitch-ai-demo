import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-background-light/80 backdrop-blur-md border-b border-primary/10 py-2' : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-primary text-white p-2 rounded-lg group-hover:bg-primary/90 transition-colors">
            <span className="material-symbols-outlined text-2xl">eco</span>
          </div>
          <span className="font-serif text-2xl font-black tracking-tight text-primary">GreenHaven</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-semibold hover:text-primary transition-colors">Home</Link>
          <Link to="/farmers" className="text-sm font-semibold hover:text-primary transition-colors">Our Farmers</Link>
          <Link to="/contact" className="text-sm font-semibold hover:text-primary transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-primary/5 rounded-full transition-colors">
            <span className="material-symbols-outlined">search</span>
          </button>
          <Link to="/cart" className="relative p-2 hover:bg-primary/5 rounded-full transition-colors">
            <span className="material-symbols-outlined">shopping_bag</span>
            <span className="absolute top-1 right-1 bg-accent-orange text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">3</span>
          </Link>
          <div className="h-10 w-10 rounded-full border-2 border-primary/20 overflow-hidden bg-slate-200 cursor-pointer">
             <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMuC1aEu4LCTAlPW4eO1EisHPRS9VPos2yQg1G7GirxyHC2RjVv2v7wL4WdpoBMQuIoL5tVDoUAc-HJ3l61rXsp_fEV0nuJUg3gK8BU6jWR5uttQg5vJse4b4CYkcjJJvk88RbvAbgKHDaGnsDncza04fsj5UPPi4TcJBhEuAf8A6wewE0Pz_8u_ME0LDLg9lsaaaj37FLj8w88oj-9ubHUvn8_llgTolxh5ZTKwz3QpmYnL2esKg4eugsOXkFFnd8Qi45qqR6JOOt" alt="User" className="w-full h-full object-cover"/>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
