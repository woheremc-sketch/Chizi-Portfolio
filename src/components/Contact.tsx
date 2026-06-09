import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Send } from 'lucide-react';

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const formElement = e.target as HTMLFormElement;
    const name = (formElement.querySelector('#name') as HTMLInputElement).value;
    const subject = (formElement.querySelector('#subject') as HTMLInputElement).value;
    const message = (formElement.querySelector('#message') as HTMLTextAreaElement).value;

    const body = `Name: ${name}\n\n${message}`;
    window.location.href = `mailto:woheremc@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <h2 className="text-base font-semibold tracking-wide text-primary-600 uppercase mb-2">Get in Touch</h2>
            <p className="text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl font-display mb-6">
              Let's Create Something Together
            </p>
            <p className="text-lg text-slate-600 mb-10 max-w-lg">
              Have a project in mind or want to discuss a potential collaboration? I'm currently accepting new freelance commissions.
            </p>

            <div className="space-y-8">
              <a href="mailto:woheremc@gmail.com" className="flex items-start group">
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full border border-slate-200 bg-white group-hover:border-primary-300 group-hover:bg-primary-50 transition-colors">
                  <Mail className="w-5 h-5 text-slate-600 group-hover:text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-slate-500">Email Address</p>
                  <p className="text-lg font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">woheremc@gmail.com</p>
                </div>
              </a>

              <a href="tel:09039397679" className="flex items-start group">
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full border border-slate-200 bg-white group-hover:border-primary-300 group-hover:bg-primary-50 transition-colors">
                  <Phone className="w-5 h-5 text-slate-600 group-hover:text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-slate-500">Phone</p>
                  <p className="text-lg font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">090 3939 7679</p>
                </div>
              </a>
            </div>

            <div className="mt-12 bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
              <h3 className="font-semibold text-slate-900 mb-2">Availability</h3>
              <div className="flex items-center text-slate-600">
                <span className="relative flex h-3 w-3 mr-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                Available for freelance opportunities
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="bg-white rounded-2xl shadow-xl shadow-slate-200/40 border border-slate-100 p-8 sm:p-10"
          >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="mt-1 block w-full rounded-lg border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm py-3 px-4 border bg-slate-50 placeholder-slate-400"
                    placeholder="Jane Doe"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="mt-1 block w-full rounded-lg border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm py-3 px-4 border bg-slate-50 placeholder-slate-400"
                    placeholder="jane@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    required
                    className="mt-1 block w-full rounded-lg border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm py-3 px-4 border bg-slate-50 placeholder-slate-400"
                    placeholder="Project Inquiry"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    className="mt-1 block w-full rounded-lg border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm py-3 px-4 border bg-slate-50 placeholder-slate-400 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-slate-900 hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all group"
                >
                  Send Message
                  <Send className="ml-2 w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
