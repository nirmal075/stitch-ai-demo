import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="group bg-white dark:bg-slate-900 rounded-lg p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/10 relative">
      <div className="aspect-square rounded-lg overflow-hidden mb-5 relative">
        <img
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          src={product.image}
          alt={product.name}
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-accent-orange uppercase flex items-center gap-1 shadow-sm">
          <span className="material-symbols-outlined text-xs">schedule</span>
          Picked {product.pickedTime} ago
        </div>
      </div>
      <div className="space-y-1 pr-10">
        <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">{product.name}</h3>
        <div className="flex items-center gap-2">
          <span className="text-primary font-bold">${product.price.toFixed(2)}</span>
          <span className="text-slate-400 text-xs font-medium">/ {product.unit}</span>
        </div>
        <p className="text-[11px] text-slate-500 font-medium">Picked On: {product.pickedDate}</p>
      </div>
      <Link to={`/product/${product.id}`} className="absolute bottom-6 right-6 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-110 transition-transform">
        <span className="material-symbols-outlined">add</span>
      </Link>
    </div>
  );
};

export default ProductCard;
