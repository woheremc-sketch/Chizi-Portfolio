import { ArrowRight, Download } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[90vh] flex items-center relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-primary-50 rounded-full blur-3xl opacity-50 -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-50 -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-primary-700 bg-primary-50 ring-1 ring-inset ring-primary-600/20 mb-6">
              Available for Freelance Projects
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-4 leading-tight">
              Hi, I'm <span className="text-primary-600">Chizi Woherem</span>
            </h1>
            
            <h2 className="text-xl sm:text-2xl font-display font-medium text-slate-700 mb-6">
              Artist, Illustrator & Graphic Designer
            </h2>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
              Transforming ideas into compelling visual experiences through illustration, character design, and graphic storytelling. Dedicated to creating artwork that captures each client's unique vision.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 group"
              >
                View Portfolio
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-slate-200 text-base font-medium rounded-lg text-slate-700 bg-transparent hover:bg-slate-50 hover:border-slate-300 transition-all hover:-translate-y-0.5"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-md mx-auto lg:max-w-none lg:w-[90%]"
          >
            <div className="relative aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl bg-slate-200 border-8 border-white">
              {/* Using a placeholder aesthetic image for the artist */}
              <img
                src="https://i.ibb.co/XrYPfypb/Navy-suit.png"
                alt="Navy-suit"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-dots text-slate-300 -z-10" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary-100 rounded-full blur-2xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
