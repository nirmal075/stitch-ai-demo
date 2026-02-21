import React from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';

const Contact = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-20">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-accent-orange font-bold text-sm tracking-widest uppercase mb-4 block">Get In Touch</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-primary mb-6 leading-tight">We'd Love to Hear from You</h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Have questions about our organic produce, want to visit the farm, or interested in a partnership? Send us a message below.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <div className="bg-white dark:bg-slate-900/50 p-8 lg:p-10 rounded-xl shadow-xl shadow-primary/5 border border-primary/5">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-primary ml-1">Full Name <span className="text-accent-orange">*</span></label>
                  <input type="text" placeholder="John Doe" className="w-full bg-background-light dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary rounded-full px-6 py-4 text-slate-900 dark:text-slate-100 placeholder:text-slate-400" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-primary ml-1">Email Address <span className="text-accent-orange">*</span></label>
                  <input type="email" placeholder="john@example.com" className="w-full bg-background-light dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary rounded-full px-6 py-4 text-slate-900 dark:text-slate-100 placeholder:text-slate-400" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-primary ml-1">Subject</label>
                <select className="w-full bg-background-light dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary rounded-full px-6 py-4 text-slate-900 dark:text-slate-100 appearance-none">
                  <option>General Inquiry</option>
                  <option>Order Support</option>
                  <option>Farm Visit</option>
                  <option>Wholesale Inquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-primary ml-1">Your Message <span className="text-accent-orange">*</span></label>
                <textarea rows="5" placeholder="Tell us how we can help..." className="w-full bg-background-light dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary rounded-xl px-6 py-4 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 resize-none"></textarea>
              </div>
              <Button type="submit" className="w-full">
                <span>Send Message</span>
                <span className="material-symbols-outlined text-sm">send</span>
              </Button>
            </form>
          </div>

          {/* Contact Information & Visuals */}
          <div className="space-y-10">
            {/* Info Cards */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-primary/5 dark:bg-primary/10 p-6 rounded-xl border border-primary/10">
                <div className="bg-accent-orange text-white size-10 rounded-full flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-xl">location_on</span>
                </div>
                <h3 className="font-bold text-primary mb-2">Our Location</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  GreenHaven Lane<br />
                  Organic Valley, CA 90210
                </p>
              </div>
              <div className="bg-primary/5 dark:bg-primary/10 p-6 rounded-xl border border-primary/10">
                <div className="bg-primary text-white size-10 rounded-full flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-xl">call</span>
                </div>
                <h3 className="font-bold text-primary mb-2">Phone & Email</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  +1 (555) 123-4567<br />
                  hello@greenhavenfarms.com
                </p>
              </div>
            </div>

            {/* Office Photo */}
            <div className="relative group overflow-hidden rounded-xl h-[300px] shadow-lg border border-primary/5">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd9EVFVrhKUA2OE6tQFXa9ZFKvu6y3R-nmafRp3ZB5sWR9X2Xwn_ruu_Oqgz123v-j7UJNSPlt99uS9lQG5FWnYfCL_tgiFLXOXec4AVAav57PRPLcQm2ChaSkpUeKirpMPCWZyh6nwGeLDVRVnh6y9dz1t4fO-Mh2nmnOAtf2xeRDGWVk06q4LRGpS7jhIgq9CGIPseUp3GtSAGQaeRneJqwDYi1oaMMF-RqoMA05lJebG4k7fT5nHMlQ4mB4clwNmnvxSyvcLlbu" alt="Farm Office" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-bold text-lg">Farm Office & Visitor Center</p>
                <p className="text-sm opacity-90">Open Mon-Sat: 8:00 AM - 5:00 PM</p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-xl overflow-hidden h-[200px] border border-primary/10 shadow-inner bg-slate-200 dark:bg-slate-800">
               <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAFXkyySo2hgEsM-9DcHotXdN3eGUmK5pNUQ95n4Mqo53kY22IjOgk9QrwKBZM-NznaTuZJI1pnEGV_4ZR8HTij8gdqZFhKmI_7QuH5u9pDe1_f5xP4gjcWgOpjUG0Z-pfBSfKiRbpTtVjoCqjuRKSEzqOJox2sWmwtUkvD2Siw7Yk3KPizzSjifsV3m7SY8Pa44VBdoGM6De5W1uhRvVVBsWBBnnkU8a2tgaZ_IYcOWRLoi3oTXYraWiGAzszeNfHy5SIBTESJVob0")'}}>
                  <div className="bg-accent-orange text-white p-2 rounded-full shadow-lg relative z-10 animate-bounce">
                     <span className="material-symbols-outlined block">location_on</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
