import React from 'react';

const FarmerCard = ({ farmer }) => {
  return (
    <div className="group bg-white dark:bg-slate-900 rounded-lg p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/10">
      <div className="aspect-[4/5] rounded-lg overflow-hidden mb-6 relative">
        <img
          src={farmer.image}
          alt={farmer.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {farmer.experience && (
             <div className="absolute bottom-4 left-4">
                <span className="bg-background-light/90 backdrop-blur text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-tighter">{farmer.experience}</span>
             </div>
        )}
      </div>
      <h3 className="font-serif text-2xl text-slate-900 dark:text-white mb-1">{farmer.name}</h3>
      <p className="text-primary font-bold text-sm uppercase tracking-wide mb-4">{farmer.role}</p>
      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 italic">"{farmer.quote}"</p>

      {farmer.tags && (
        <div className="flex flex-wrap gap-2">
            {farmer.tags.map((tag, i) => (
                <span key={i} className="flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                     {tag.icon && <span className="material-symbols-outlined text-sm">{tag.icon}</span>}
                     {tag.label}
                </span>
            ))}
        </div>
      )}
    </div>
  );
};

export default FarmerCard;
