import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const cartItems = [
  {
    id: 1,
    name: "Heirloom Tomatoes",
    price: 4.50,
    unit: "lb",
    quantity: 2,
    subtotal: 9.00,
    note: "Locally grown, vine-ripened",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQ6PG0fckIvJelB7J5XO4baYwbG2WT_qXb4iquoY4H_awPY6M4q2lKsy_31_lWvgAIdT_BG1yppMuxlmyrILjsUJc0RG7fdBkTpKLjaKa_qaiJNZeYFOf1-fjeA4kk9meRcBs4nnZYtTZ4_F6_EVWIU15GnWWXvEGJCul2czvkUo4vV0VplqLZFOIeF8JKu8hs-i5pQ2r7IQ1wCGv8lfCcwPwcrpSFEFIhSY5W6LYp1o9oGUOQz44Kv-ohVdhqc2nzzHBI67yUZu0y"
  },
  {
    id: 2,
    name: "Organic Kale",
    price: 3.00,
    unit: "bunch",
    quantity: 1,
    subtotal: 3.00,
    note: "Freshly picked this morning",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXiEwGDwt20IDBp6_GTLdKDdVnDJ1iuKHaMn_TIHb3DWecJ5iHdh9KLaq3aABM-waSXjXaLeWTUJXguJHvCC0V4cOMMCizvpY7LBMEN6boxzSzSkfgo6xFpMNOde-26IjPwyJSKVl1j1iF58UrUdnbHuJS3-LnLp_e1rZyePHsAA_dmQS1LluDkNN04BE9p47YeMeCfG20g6uau4l3t00KtbxyrcSnleUmaaJwgX34_BfAK6hDA8FKtj-DSV7H4KOcLw4sNTJ7YY_D"
  },
  {
    id: 3,
    name: "Honeycrisp Apples",
    price: 2.50,
    unit: "lb",
    quantity: 3,
    subtotal: 7.50,
    note: "Extra crunchy, sweet & tart",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtRj59Zb6kXWuTv1bEeyiXvypShrbJWmSB_QnbbE51sGPJnss65oqkE9d0DBHd2idQtjY9OOCiiazKjwQKDPidKTT-c3SBtXp6WSTk2psds6SjKc3vgdlSxGMqKGgAfLCSovjYXhm28m07szaf800tf4lWBWpIMx9Ab9uLxfOzApkVukzs1KBWFskvKtw3cbuwuvubXxhq9044reHXgMTfml7D9xjvpycTTHfQ5yQVIw9nGkuKle7DTbHwJYghy9CyxmXdAT85sJo9"
  }
];

const Cart = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col gap-2 mb-8">
          <Link to="/" className="flex items-center gap-2 text-primary font-semibold text-sm hover:underline w-fit">
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Continue Shopping
          </Link>
          <h1 className="text-4xl font-extrabold text-primary dark:text-slate-100">Your Fresh Harvest</h1>
          <p className="text-primary/60 dark:text-slate-400">Review your farm-fresh selections before checkout.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map(item => (
              <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 bg-white dark:bg-slate-800/50 p-6 rounded-2xl shadow-sm border border-primary/5">
                <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 space-y-1 w-full text-center sm:text-left">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-primary dark:text-slate-100">{item.name}</h3>
                    <button className="text-slate-400 hover:text-red-500 transition-colors">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                  <p className="text-primary/60 dark:text-slate-400 text-sm italic">{item.note}</p>
                  <p className="text-lg font-bold text-primary mt-2">${item.price.toFixed(2)} <span className="text-sm font-normal text-slate-500">/ {item.unit}</span></p>
                </div>
                <div className="flex items-center gap-4 bg-primary/5 rounded-full px-4 py-2">
                  <button className="size-8 flex items-center justify-center rounded-full bg-white dark:bg-slate-700 text-primary shadow-sm hover:bg-primary hover:text-white transition-all">
                    <span className="material-symbols-outlined text-sm">remove</span>
                  </button>
                  <span className="w-6 text-center font-bold">{item.quantity}</span>
                  <button className="size-8 flex items-center justify-center rounded-full bg-white dark:bg-slate-700 text-primary shadow-sm hover:bg-primary hover:text-white transition-all">
                    <span className="material-symbols-outlined text-sm">add</span>
                  </button>
                </div>
                <div className="text-right min-w-[80px]">
                  <p className="text-xl font-black text-primary">${item.subtotal.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-white dark:bg-slate-800/80 p-8 rounded-3xl shadow-xl border border-primary/10 space-y-6">
              <h3 className="text-2xl font-black text-primary dark:text-slate-100">Order Summary</h3>
              <div className="space-y-4 border-b border-primary/10 pb-6">
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900 dark:text-slate-100">$19.50</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Delivery Fee</span>
                  <span className="font-bold text-primary">FREE</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Estimated Tax</span>
                  <span className="font-bold text-slate-900 dark:text-slate-100">$1.56</span>
                </div>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-xl font-bold text-primary">Total</span>
                <span className="text-3xl font-black text-primary">$21.06</span>
              </div>
              <div className="space-y-3">
                <button className="w-full bg-accent-orange hover:bg-accent-orange/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-accent-orange/20 transition-all flex items-center justify-center gap-2 group">
                  Proceed to Checkout
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
                <p className="text-[10px] text-center text-slate-400 uppercase tracking-widest flex items-center justify-center gap-1">
                  <span className="material-symbols-outlined text-xs">verified_user</span>
                  Secure encrypted checkout
                </p>
              </div>
              <div className="bg-primary/5 p-4 rounded-2xl">
                <div className="flex gap-3">
                  <span className="material-symbols-outlined text-primary">local_shipping</span>
                  <div>
                    <p className="text-sm font-bold text-primary">Estimated Delivery</p>
                    <p className="text-xs text-primary/60">Tomorrow, 9:00 AM - 12:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;
