import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-black text-white pt-32 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-24"
        >
          <h1 className="text-6xl font-bold tracking-tighter mb-8 leading-[0.9]">Get in <br /><span className="text-white/40">Touch.</span></h1>
          <p className="text-xl text-white/60">Have questions about our technology or need enterprise support? Our team of experts is here to help.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-24 mb-32">
          <div className="space-y-12">
            <div className="flex items-start gap-6">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Email Us</h4>
                <p className="text-white/40 mb-4 text-sm">General inquiries and research collaboration.</p>
                <a href="mailto:hello@deepcheck.ai" className="text-lg font-bold hover:text-white/60 transition-colors">hello@deepcheck.ai</a>
              </div>
            </div>
            
            <div className="flex items-start gap-6">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Live Support</h4>
                <p className="text-white/40 mb-4 text-sm">Available for Pro and Enterprise users 24/7.</p>
                <button className="px-6 py-2 rounded-full border border-white/20 text-sm font-bold hover:bg-white/5 transition-all">Start Chat</button>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Visit Us</h4>
                <p className="text-white/40 mb-4 text-sm">Our research labs are located in Hyderabad.</p>
                <p className="text-lg font-bold">Venkatapur, Ghatkesar, Medchal–Malkajgiri district, Hyderabad, Telangana, India. 500 088</p>
              </div>
            </div>
          </div>

          <div className="p-12 rounded-[3rem] bg-white/5 border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <h3 className="text-2xl font-bold mb-10">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/40 transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/40 transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/40 transition-colors appearance-none">
                  <option>General Inquiry</option>
                  <option>Enterprise Sales</option>
                  <option>API Support</option>
                  <option>Research Partnership</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Message</label>
                <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/40 transition-colors" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full py-4 rounded-xl bg-white text-black font-bold flex items-center justify-center gap-2 hover:bg-white/90 transition-all">
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
