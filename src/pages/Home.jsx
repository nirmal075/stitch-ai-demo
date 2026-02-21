import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';

const products = [
  {
    id: 1,
    name: "Heirloom Tomatoes",
    price: 6.50,
    unit: "lb",
    pickedTime: "4h",
    pickedDate: "Oct 24, 6:00 AM",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6iYDmevCbOC4rQW27Sk4E4fD417gg6Bw8mfToELkYpwl_ZAJX8BR3CkCiPFOLFWnWhwciRy4QbHGUQTyv_NTrwG7RX7XPjD9m9MRyWZtl5zy9gDTUhaQRGhqU3X01WjY01Xd4wwltet4nRVdzB5wqe-sK7rb6ZmtYEyZTzy7gIcFJVFkzbSBZtIXs_DOJEgj9gmRCN34s_fe-0VHNiTBtDOW_59Vq6kgniUbf3Hy_1lVR0LPUc16vwhO3QuiyTxTM6RSAYNmJSkd1"
  },
  {
    id: 2,
    name: "Organic Curly Kale",
    price: 4.00,
    unit: "bunch",
    pickedTime: "3h",
    pickedDate: "Oct 24, 6:30 AM",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuByf-G0RX2O7YnUGYziBAohrO7xPVlklfvKXHuSGFojP3vSXz6346rH0LMrRknloqsBHhUHrTF0Qkvqb73WSTXwSKwIt5F9uvuugiN7FHJiPdKN-0taHHxLtH8NxBC6mKZ9APDW5VlFGrUm8F4ekD5ntbCz0X7k156GPLjKnGY_4ReN9D4Mo5WjJn6AVbmEJoxvHZjnvYw1LA60LvknP9kJ1YmhEeTDFrj9GudkkEipdPQSyUZ-2snjmZU5s2urDqa_hSzByVsaZhE3"
  },
  {
    id: 3,
    name: "Rainbow Carrots",
    price: 5.25,
    unit: "bunch",
    pickedTime: "5h",
    pickedDate: "Oct 24, 5:45 AM",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYps0VVZm1KFFs3BzuzdMJZYj4iltKbhH1_YDM9SnzdKj9QhROsA1vlYUP6zhAuyNnDu0b_gWafgzyXz-PfpGeub-H-aH_FYnJfuJoujOzYJZVoWP-sTumvculCOK88SWz7jObshJsV2V-So9Po5Mral0FfPMQ_EqX4WKGCfn4VV4Gp7FP5108hDkWCZcCwuKiixPKGxHBXiTF8LOVw3nP_RJIciSvghN1u2hoPvE4OTOeEdEkTSLSiYUQDqGrcptkK-RZ5yQlZvFH"
  },
  {
    id: 4,
    name: "Wild Arugula",
    price: 4.50,
    unit: "bag",
    pickedTime: "4h",
    pickedDate: "Oct 24, 6:15 AM",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhPZxLtoxnGxAUAJy6Kd-m2CUqzDtXUs6ZWap-LYhgjT0fB55M8ChazeHbjCVl0WsXcONrRFalIPJVvfPsH0gZogiIu_E1jq3XWZGJUboEr2kbuhoQEykjn2fwNrcvr4eRDBnjNavr2UcSxYdgober5naJHcXyFnwF9FF6wAWT0rIC3dXke0CejQez60gzfhHsJ5MF0APqv2sh0-vGncw5M-hwCn-4J00pb10gVzrPKs-X508nT5GFrro4KmjAZ2GUiaFb_GYSogXb"
  }
];

const Home = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-12 md:py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold">
              <span className="material-symbols-outlined text-lg">verified</span>
              <span>100% Certified Organic</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.1] text-slate-900 dark:text-white">
              Freshness from <span className="text-primary italic">Our Soil</span> to Your Door
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
              Experience the vitality of seasonal produce harvested at dawn and delivered by dusk. Sustaining your health and our local ecosystem.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/farmers" className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center gap-2">
                <span>Shop Now</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
              <Link to="/farmers" className="px-8 py-4 bg-white border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all">
                Meet the Farmers
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-xl overflow-hidden aspect-[4/3] shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFwpLskU9R0wmovTx506po4nC-Y_41Ouap61ES39EvHuC3ZDz8tq9AQOgJt1lN917K-93txaXNSyLCGLUdcLC0hOllCyVnW9jIJbGwekWgXjQqHWV2BXCidILMwcfrfDLLcL3Ou7lzwfL4oO25_cBesv_Zt_QUY9n4CZfNbHsITE2F2A1ciwmxTAwhkbSdfmBQBOphUEz_8nXLuf1QEe8Y07WrGcGzevetJhX3QGK9pD2NgnB0QddNIV6dRBV9T3l2kTVQ_F_T0u7q"
                alt="Farm"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-xl max-w-[200px]">
              <p className="text-accent-orange font-bold text-3xl">4.9/5</p>
              <p className="text-sm font-medium text-slate-500">Average farm rating from 2k+ families</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid Section */}
      <section className="pt-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-accent-orange mb-2">
              <span className="material-symbols-outlined">bolt</span>
              <span className="uppercase tracking-widest text-xs font-black">Live Update</span>
            </div>
            <h2 className="font-serif text-4xl text-slate-900 dark:text-white">Picked Today</h2>
          </div>
          <div className="flex gap-4">
            <button className="p-3 border border-slate-200 rounded-full hover:bg-primary/5 transition-colors">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="p-3 border border-slate-200 rounded-full hover:bg-primary/5 transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="mt-32 mb-20 px-6 max-w-7xl mx-auto">
        <div className="bg-primary rounded-xl p-12 relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="text-white max-w-lg">
              <h2 className="font-serif text-4xl mb-4">Join our farm collective</h2>
              <p className="text-white/80">Get the harvest schedule delivered to your inbox every Sunday evening. Never miss your favorite seasonal picks.</p>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 rounded-full px-6 py-4 w-full md:w-80 focus:ring-accent-orange focus:border-accent-orange outline-none border"
              />
              <button className="px-8 py-4 bg-accent-orange text-white rounded-full font-bold hover:bg-white hover:text-accent-orange transition-all shrink-0">
                Join Now
              </button>
            </div>
          </div>
          <div className="absolute -right-10 -bottom-10 text-white/5 pointer-events-none">
            <span className="material-symbols-outlined text-[300px]">eco</span>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
