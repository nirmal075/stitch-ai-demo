import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-primary text-white/90 py-12 px-6 lg:px-10 border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-2xl">eco</span>
          <span className="text-xl font-bold tracking-tight">GreenHaven Farms</span>
        </div>
        <div className="flex flex-wrap justify-center gap-8 text-sm font-medium">
          <Link to="/privacy" className="hover:text-accent-orange transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-accent-orange transition-colors">Terms of Service</Link>
          <Link to="/shipping" className="hover:text-accent-orange transition-colors">Shipping Info</Link>
          <Link to="/sitemap" className="hover:text-accent-orange transition-colors">Sitemap</Link>
        </div>
        <p className="text-xs text-white/60">
          © 2024 GreenHaven Farms. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
