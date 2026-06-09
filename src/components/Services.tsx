import { motion } from 'motion/react';
import { Palette, PenTool, LayoutTemplate, Shapes } from 'lucide-react';

const SERVICES = [
  {
    title: "Character Design Commissions",
    icon: Palette,
    description: "Custom character creation for personal, commercial, and creative projects. Bringing your unique characters to life from concept to final render."
  },
  {
    title: "Graphic Design for Brands",
    icon: LayoutTemplate,
    description: "Professional visual assets that strengthen brand identity and communication, including marketing materials and layout designs."
  },
  {
    title: "Concept Art",
    icon: Shapes,
    description: "Creative concept development for characters, worlds, products, and visual narratives to guide your project's artistic direction."
  },
  {
    title: "Logo Design",
    icon: PenTool,
    description: "Unique and memorable logo creation tailored specifically to your business and personal branding needs."
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold tracking-wide text-primary-400 uppercase">Services</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight sm:text-4xl font-display text-white">
            How Can We Work Together?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col sm:flex-row gap-6 p-8 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-primary-500/20 flex items-center justify-center border border-primary-500/30">
                    <Icon className="w-7 h-7 text-primary-400" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
