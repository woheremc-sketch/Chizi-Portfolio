import { motion } from 'motion/react';
import { GraduationCap, Briefcase, Heart, PenTool } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold tracking-wide text-primary-600 uppercase">About Me</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl font-display">
            The Artist Behind the Art
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Bio Side */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 space-y-6 text-lg text-slate-600 leading-relaxed"
          >
            <p>
              I am an artist with a profound passion for both graphic art and traditional art. Born in the United Kingdom, I find joy in sketching, exploring visual storytelling, and immersing myself in the world of animation.
            </p>
            <p>
              With extensive experience working directly with clients on commissioned artwork, I believe that the best creations come from a blend of unbridled creativity and crystal-clear communication. My goal is always to deliver artwork that effectively reflects and elevates the client's original vision and goals.
            </p>
            
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-6 mt-8 flex flex-col sm:flex-row gap-6">
              <div className="flex-1">
                <h3 className="flex items-center text-slate-900 font-semibold mb-2">
                  <GraduationCap className="w-5 h-5 mr-2 text-primary-600" /> Education
                </h3>
                <p className="text-slate-600 text-base">Bachelor of Arts (BA) in Cartoon & Comic Art</p>
              </div>
              <div className="hidden sm:block w-px bg-slate-200" />
              <div className="flex-1">
                <h3 className="flex items-center text-slate-900 font-semibold mb-2">
                  <Heart className="w-5 h-5 mr-2 text-primary-600" /> Interests
                </h3>
                <p className="text-slate-600 text-base">Sketching, Visual Storytelling, Animation</p>
              </div>
            </div>
          </motion.div>

          {/* Experience Side */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative pl-8 sm:pl-0">
              {/* Timeline Line */}
              <div className="hidden sm:block absolute left-8 top-2 bottom-0 w-px bg-slate-200"></div>
              
              <div className="relative sm:pl-16">
                {/* Timeline dot */}
                <div className="hidden sm:flex absolute left-8 -translate-x-1/2 top-1 w-8 h-8 rounded-full bg-white border-4 border-primary-100 items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary-600"></div>
                </div>
                
                <h3 className="flex items-center text-xl font-bold text-slate-900 mb-1">
                  <Briefcase className="w-5 h-5 mr-2 sm:hidden text-primary-600" />
                  Freelance Artist
                </h3>
                <p className="text-sm font-medium text-primary-600 mb-4">Present</p>
                
                <ul className="space-y-3">
                  {[
                    "Created commissioned artwork for diverse clients.",
                    "Collaborated closely with clients to understand project objectives.",
                    "Developed custom illustrations and designs tailored to client requirements.",
                    "Managed project timelines and revisions efficiently.",
                    "Delivered high-quality creative solutions across multiple artistic disciplines."
                  ].map((item, idx) => (
                    <li key={idx} className="flex text-slate-600 text-base">
                      <PenTool className="w-5 h-5 mr-3 flex-shrink-0 text-slate-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
