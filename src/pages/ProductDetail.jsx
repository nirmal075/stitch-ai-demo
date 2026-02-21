import React, { useState } from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';

const ProductDetail = () => {
  const [quantity, setQuantity] = useState(1);
  const [purchaseType, setPurchaseType] = useState('one-time');

  // Mock data - in a real app this would fetch based on ID
  const product = {
    name: "Organic Heirloom Tomatoes",
    price: 12.50,
    unit: "2lb Box",
    description: "Bursting with rich, earthy flavor and vibrant colors, our heirlooms are vine-ripened in mineral-rich soil. Perfect for rustic salads, slow-roasted sauces, or simple snacking.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD-FwS111YmUn3HNLYasrdMlMVpjm1ZZvYZuNFwrPmBN9wDLYBIRlHzRESGg_Qajp98vP5YHJlUfv673evem26IeRKu9VB-YiL_S_6Sg-ZLxpQiTYx012QdlXGaqCwuLxOrSPq7KmdevMED6_WpeOufaJ6yFn4V7YkIk2YZIT16WkJkyriagLN74Ucx0gNiq7clI5F9rPvLOB_-ZD09aHR_WfAoiwDYUPo2CMfxkITIbsOWMlAeCGRKEsxNHDyaDpu1pnbo4OvkMznx",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAQBAxv5LnbH3yk4Lps5OwHKGiqVZ1i_Xag60xfT6IpFJCKVHwZ5EEbdU23GdVNivlcrWiNuECBGr3xdy8QZe70QwrqVjq1ZkUcuwZd-0pe4jmzpuQYpP4KcFvZE2b710eHbjmVUWzSsI90c8e_WmJVr5XiOK8lIX2ns5NPJ2ABpCCuq7vgBFBTo9H7w9HDz-f8BOTu8NHsYu4d6g_aCbkeg6kustKzZrxF8v2Pq8fNfLGIA7px-ll0JI6e-Y1I8cvU12R9GW7jSn65",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAZmtZBOezTVDTUOIHLvzR_LUavpgvMTf6qP-Q6ZKfbRkmiY5n6EHdu7EsfbPeBQWMl8UYVy38YR5pLTA-sYreFIUxCwxWcuHLNYTU257LVfYHlV__ArOl_Yb25NrTg6abg9tIDm_eSrAgl_2_A-BkaUcHtWHPoUuXpAJnfQmryX9_ISXSd9madWrbjVNX4ZJ3MuuzclSe0064iMGMN0t4hNmwe30SG82SkiawuRJSYpOhW1w4fZHxwiu9_qBuVdoh7hDIyx8Hh2hsI",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBBOCwzNBpUcF9rGAEK7TTeG2-mIKCpuzI27a8ahEKNP77ZALHHhUYXU0gmq5k0A9CbWKq_ZGFbdZV8xORCWdwxpGGX6QSf_tufioE6Z-OujtBe2J03slRW-pVl-wdSJCOxHhVOQ9_LoEB7d06enepLQOkYMa9bRONikFJfIK_2M7YgXO8vWnJ1MbLDjIyNDj6UU6rhoLExLYfzO0hZ9MoZN0P7cdjTRJPpKgS1KbtMstGknY-lU8rg1UlkXz-uhQOjCe6dHBAfmR9f"
    ]
  };

  const [activeImage, setActiveImage] = useState(product.images[0]);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12 lg:grid lg:grid-cols-2 lg:gap-16 items-start">
        {/* Left: Image Gallery */}
        <section className="space-y-4">
          <div className="relative group aspect-[4/5] rounded-xl overflow-hidden bg-background-light shadow-xl">
            <img alt="Main Product" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={activeImage} />
            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm border border-primary/20 px-4 py-2 rounded-full flex items-center gap-2 shadow-sm">
              <span className="material-symbols-outlined text-primary text-sm">verified</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Field-to-Phone Tracking</span>
            </div>
            <div className="absolute bottom-6 right-6 bg-accent-orange text-white px-4 py-1 rounded-full font-bold text-sm shadow-lg">
              Peak Season
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(img)}
                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${activeImage === img ? 'border-primary ring-2 ring-primary/20 shadow-md' : 'border-transparent hover:border-primary/50'}`}
              >
                <img alt={`Thumb ${index + 1}`} className="w-full h-full object-cover" src={img} />
              </button>
            ))}
          </div>
        </section>

        {/* Right: Product Info */}
        <section className="mt-12 lg:mt-0 flex flex-col gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary font-semibold text-sm">
              <span className="material-symbols-outlined text-sm">local_shipping</span>
              Harvested 24h ago
            </div>
            <h1 className="text-5xl font-serif text-primary leading-tight">{product.name}</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-4 border-y border-primary/10 py-8">
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">eco</span>
              </div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Pesticide Free</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">co2</span>
              </div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Carbon Neutral</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">groups</span>
              </div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Family Owned</span>
            </div>
          </div>

          {/* Harvest Timeline */}
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold uppercase tracking-widest text-primary/60">Harvest Journey</h3>
              <span className="text-xs font-medium px-2 py-1 bg-primary/10 text-primary rounded">Batch #882</span>
            </div>
            <div className="relative px-2">
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-primary/10 -translate-y-1/2"></div>
              <div className="absolute top-1/2 left-0 w-3/4 h-0.5 bg-primary -translate-y-1/2"></div>
              <div className="relative flex justify-between">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary ring-4 ring-white dark:ring-background-dark z-10"></div>
                  <span className="text-[10px] font-bold text-slate-400">Planted</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary ring-4 ring-white dark:ring-background-dark z-10"></div>
                  <span className="text-[10px] font-bold text-slate-400">Growing</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-accent-orange border-4 border-white dark:border-background-dark shadow-sm z-10 -mt-1 scale-110"></div>
                  <span className="text-[10px] font-black text-primary">Harvested</span>
                </div>
                <div className="flex flex-col items-center gap-2 opacity-50">
                  <div className="w-3 h-3 rounded-full bg-slate-300 ring-4 ring-white dark:ring-background-dark z-10"></div>
                  <span className="text-[10px] font-bold text-slate-400">Delivery</span>
                </div>
              </div>
            </div>
          </div>

          {/* Purchase Logic */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-primary/5 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</span>
                <span className="text-sm text-slate-500 font-medium"> / {product.unit}</span>
              </div>
              <div className="flex items-center gap-4 bg-primary/5 p-1 rounded-full">
                <button
                  onClick={() => setPurchaseType('one-time')}
                  className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${purchaseType === 'one-time' ? 'bg-primary text-white shadow-md' : 'text-slate-600 hover:text-primary'}`}
                >
                  One-time
                </button>
                <button
                  onClick={() => setPurchaseType('subscription')}
                  className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${purchaseType === 'subscription' ? 'bg-primary text-white shadow-md' : 'text-slate-600 hover:text-primary'}`}
                >
                  Subscription
                </button>
              </div>
            </div>
            {purchaseType === 'subscription' && (
              <div className="bg-accent-orange/5 border border-accent-orange/20 p-3 rounded-xl flex items-center gap-3">
                <span className="material-symbols-outlined text-accent-orange">auto_awesome</span>
                <p className="text-sm text-accent-orange font-semibold">
                  Subscribe now and save 15% on every weekly box.
                </p>
              </div>
            )}
            <div className="flex gap-4">
              <div className="flex items-center bg-background-light dark:bg-slate-800 rounded-full px-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-primary hover:bg-white dark:hover:bg-slate-700 rounded-full transition-colors"
                >
                  <span className="material-symbols-outlined text-sm font-bold">remove</span>
                </button>
                <span className="w-10 text-center font-bold text-primary">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 text-primary hover:bg-white dark:hover:bg-slate-700 rounded-full transition-colors"
                >
                  <span className="material-symbols-outlined text-sm font-bold">add</span>
                </button>
              </div>
              <Button className="flex-1">
                <span className="material-symbols-outlined">add_shopping_cart</span>
                Add to Delivery
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default ProductDetail;
