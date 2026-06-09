import { motion } from 'motion/react';
import { Pencil, UserSquare2, Compass, Layers, Clapperboard } from 'lucide-react';

const SKILLS = [
  {
    name: "Illustration",
    icon: Pencil,
    description: "Creating engaging and highly-detailed visual stories for various mediums."
  },
  {
    name: "Character Design",
    icon: UserSquare2,
    description: "Developing unique and expressive characters with strong silhouettes and personality."
  },
  {
    name: "Graphic Design",
    icon: Layers,
    description: "Crafting professional visual assets, branding, and layouts that communicate effectively."
  },
  {
    name: "Digital Painting",
    icon: Compass, // Using a substitute icon for a brush-like concept
    description: "Rendering high-quality artwork with strong lighting, texture, and composition."
  },
  {
    name: "Storyboarding",
    icon: Clapperboard,
    description: "Translating scripts and concepts into sequential art to guide visual storytelling."
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-20 bg-slate-50 border-t border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold tracking-wide text-primary-600 uppercase">Expertise</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl font-display">
            Creative Disciplines
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILLS.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{skill.name}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {skill.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
