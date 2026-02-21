import React from 'react';
import Layout from '../components/Layout';
import FarmerCard from '../components/FarmerCard';

const farmers = [
  {
    name: "Elias Thorne",
    role: "Root Vegetable Specialist",
    quote: "Elias has spent twenty years perfecting the art of regenerative soil health, ensuring every carrot and beet is packed with nutrients.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFS7DdssLxzPDKZK47HmTCCdEsoCNUmX3cFUk3Oo-JlXPwt5HB9zkhbgZRtMkM48i36BEPeJPNanDBA4gMMvmFb839s-GWspA1i_Jlpi6bC0gHLKQ57zoSnrmKxG-C4Tw1EASKzbY7ifvaWsR4u8Vp1wVJPMG88nBZzptwRz885gUb9ahEgplh3ba4ms1XQWhJRjv_17m7cNgcxWQXPjrjt8tNmItJHdup7m_QXn97Ab8DAfbe8FM1R8IVRDRqW8zm-YreTfT-vYut",
    experience: "20 Years Experience",
    tags: [
        { label: "Carrots", icon: "nutrition" },
        { label: "Heirloom Beets", icon: "eco" },
        { label: "Radishes", icon: "grass" }
    ]
  },
  {
    name: "Sarah Jenkins",
    role: "Heritage Grain Expert",
    quote: "Sarah champions ancient farming techniques to bring back lost flavors and preserve seed biodiversity for future generations.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDN3kt0KR_gSQ5NYnEa7ziZMzFriUpsvPiHQMMsOcL3-jVxMoU1myml0FenX73Y9A9vJmiMmdeCBY4CNcvsY17FOucHgwE2Tywd9r0d7bsmUWa-DDFJENOfu6syn_hkfwU1LAh4x_nC6EchhkxUgKNnCuQZqfLp-GnEMtcQwPZb-47dAF1JtHeJDnxW_pZclgHPMhG47XNmqMLrwplp13-AGwMO7RKsmY0AyidNpqiNbHzBWny06TkKwiZ6sJVKWyRTqoF4acQVSGGk",
    experience: "Heritage Certified",
    tags: [
        { label: "Einkorn", icon: "bakery_dining" },
        { label: "Spelt", icon: "grain" },
        { label: "Rye", icon: "agriculture" }
    ]
  },
  {
    name: "Marcus Vane",
    role: "Orchard Manager",
    quote: "Marcus focuses on biodiversity and integrated pest management in our groves, cultivating an ecosystem where trees and wildlife thrive.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTnWOMRFsedKKB8ZyleNlHDuS_90yZo5PqTqvtxYujw1S28oVEb4X4OalK7xamAlE3RRErjyCc1b-aLtmS8GkgTJA8DDFPzS3sb2vcZM5mXZGuALD126LiebE3OfTYiTxsRBxG7jra-SeF7BDW_0uhMhXsqCaXQ2JzIpEK4UCdyY7N3Dp1rwptFTYVwl0VFZUnLPb5b97tFMpMxpy1FvRyhYzfYds7K6pMmtuuWCBkYZ6dGah1XHFMu9YBC2crNHKmJpYe9JgeCPzg",
    experience: "Biodiversity Lead",
    tags: [
        { label: "Crisp Apples", icon: "nutrition" },
        { label: "Pears", icon: "nest_eco_leaf" },
        { label: "Peaches", icon: "nature_people" }
    ]
  }
];

const OurFarmers = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/30 z-10"></div>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAe_Yi6hRQ-uefqlZP8VjAofn1MKUlhsT9X8XLeTNZHqAIU9IUzHW80kAx75XkkuKZR8ic3j___v4jmNaerDgEcB6dyO2T-0PBhewKYcka4iBCvo_vsUcF0wo_7Gul9UXkf-6BBrnrNRfNVRL9m2Kj5Osz57xJOhBYFzz5WSMugboPxwKHa-AN1UAIun_v_ZM03t8SA-u0ZAgko0KQEwxa5nEBEV7x46nbGbJY5fDV-CP3aSkhBv8jP6Pg4zjSBy07o9Uz5DVpevXX8")' }}></div>
        <div className="relative z-20 text-center px-4 max-w-4xl text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-lg">
            The Hands That Feed Us
          </h1>
          <p className="text-white/95 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Meet the dedicated growers behind your seasonal harvest. We believe in transparency, community, and the beauty of small-scale agriculture.
          </p>
        </div>
      </section>

      {/* Farmers Grid */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <span className="text-accent-orange font-bold uppercase tracking-widest text-sm">Our Community</span>
          <h2 className="text-4xl md:text-5xl text-primary mt-3">Meet Our Growers</h2>
          <div className="h-1 w-20 bg-accent-orange mx-auto mt-6 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {farmers.map((farmer, index) => (
            <FarmerCard key={index} farmer={farmer} />
          ))}
        </div>
      </section>

      {/* Ethics Section */}
      <section className="bg-primary text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-accent-orange font-bold uppercase tracking-widest text-sm">Our Promise</span>
            <h2 className="text-4xl md:text-5xl mt-3">Our Growing Ethics</h2>
            <p className="text-white/70 mt-4 max-w-xl mx-auto font-display">Simple principles that guide every seed we plant and every harvest we gather.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="p-8 border border-white/10 rounded-lg hover:bg-white/5 transition-colors group">
              <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 text-accent-orange group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl">earthquake</span>
              </div>
              <h3 className="text-2xl mb-4">Soil Health</h3>
              <p className="text-white/80 leading-relaxed">
                We practice regenerative tilling and natural composting to maintain a vibrant, living soil biome that yields superior produce.
              </p>
            </div>
            <div className="p-8 border border-white/10 rounded-lg hover:bg-white/5 transition-colors group">
              <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 text-accent-orange group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl">water_drop</span>
              </div>
              <h3 className="text-2xl mb-4">Sustainable Water</h3>
              <p className="text-white/80 leading-relaxed">
                Utilizing smart drip irrigation and rainwater harvesting systems to minimize waste and protect our local aquifers.
              </p>
            </div>
            <div className="p-8 border border-white/10 rounded-lg hover:bg-white/5 transition-colors group">
              <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 text-accent-orange group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl">verified</span>
              </div>
              <h3 className="text-2xl mb-4">Heritage Seeds</h3>
              <p className="text-white/80 leading-relaxed">
                Exclusively non-GMO, heirloom seeds chosen for their incredible flavor profiles and historical resilience.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default OurFarmers;
