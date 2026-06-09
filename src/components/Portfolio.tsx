import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, X } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    title: "Taz Character Design",
    category: "Character Design",
    description: "A detailed character design project focusing on Taz, demonstrating expertise in character development and vector illustration.",
    image: "/Taz Character Project JPG.jpg",
    details: ["Character turnaround", "Color study", "Final render"]
  },
  {
    id: 2,
    title: "Minion Creation",
    category: "Character Design",
    description: "Fun and creative digital illustration of a Minion character, highlighting texturing and shading techniques.",
    image: "/Minion Creation.jpg",
    details: ["Conceptualization", "Digital painting", "Lighting and shading"]
  },
  {
    id: 3,
    title: "Mario Illustration",
    category: "Character Design",
    description: "A digital painting of the classic Mario character, exploring stylized proportions and vibrant game-inspired colors.",
    image: "/Mario.jpg",
    details: ["Sketching", "Lineart", "Coloring"]
  },
  {
    id: 4,
    title: "Potion Project",
    category: "Digital Painting",
    description: "A digital painting project of a magical potion bottle, focusing on material rendering, transparency, and specular highlights.",
    image: "/Potion Project JPG.jpg",
    details: ["Material study", "Glass rendering", "Lighting effects"]
  },
  {
    id: 5,
    title: "Digital Marketing Web Banner",
    category: "Graphic Design",
    description: "A professional web banner designed for a digital marketing agency to enhance their online presence.",
    image: "/Digital Marketing Agency Web Banner.jpg",
    details: ["Layout composition", "Typography", "Branding"]
  },
  {
    id: 6,
    title: "Event Flier Designs",
    category: "Graphic Design",
    description: "A collection of promotional flier designs with strong call-to-actions and clean layouts.",
    image: "/Flier design 1.png",
    details: ["Print-ready design", "Visual hierarchy", "Typography"]
  },
  {
    id: 7,
    title: "Corporate Identity ID Card",
    category: "Graphic Design",
    description: "Clean and modern ID card design for corporate branding, ensuring clear readability and professional aesthetics.",
    image: "/ID Card Design.png",
    details: ["Corporate branding", "Typography", "Layout design"]
  },
  {
    id: 8,
    title: "Brand Logo Design",
    category: "Logo Design",
    description: "Various logo conceptual designs focusing on typography, symbolism, and brand identity.",
    image: "/Logo.png",
    details: ["Vector design", "Brand strategy", "Typography"]
  },
  {
    id: 9,
    title: "Business Card Series 1",
    category: "Graphic Design",
    description: "A modern dual-sided business card design tailored for professionals and creative individuals.",
    image: "/Business Card Design1 Front.png",
    details: ["Front and back layouts", "Print-ready", "Brand identity"]
  },
  {
    id: 10,
    title: "Business Card Series 2",
    category: "Graphic Design",
    description: "Alternative business card design with varied branding and typography treatment.",
    image: "/Business Card Design2 Front png.png",
    details: ["Typography selection", "Minimalist layout", "Clean presentation"]
  },
  {
    id: 11,
    title: "Business Card Series 3",
    category: "Graphic Design",
    description: "A clean and bold business card design ensuring strong brand presence.",
    image: "/Business Card Design3 Front.png",
    details: ["Color contrast", "Bold typography", "Visual hierarchy"]
  }
];

const CATEGORIES = ["All", "Character Design", "Graphic Design", "Digital Painting", "Logo Design"];

export function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);

  const filteredProjects = PROJECTS.filter(project => 
    filter === "All" || project.category === filter
  );

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-base font-semibold tracking-wide text-primary-600 uppercase">Portfolio</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl font-display">
            Selected Works
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === category
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 text-white font-medium flex items-center transition-all duration-300">
                      View Project <ExternalLink className="w-4 h-4 ml-2" />
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-display">{project.title}</h3>
                <p className="text-primary-600 font-medium text-sm mt-1">{project.category}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl overflow-hidden max-w-4xl w-full max-h-[90vh] flex flex-col md:flex-row shadow-2xl"
            >
              <div className="md:w-1/2 h-64 md:h-auto bg-slate-100 relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8 overflow-y-auto">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-primary-600 font-medium text-sm mb-1">{selectedProject.category}</p>
                    <h3 className="text-2xl font-bold text-slate-900 font-display">{selectedProject.title}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {selectedProject.description}
                </p>
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                  <h4 className="font-semibold text-slate-900 mb-3 hover:text-primary-600">Project Highlights</h4>
                  <ul className="space-y-2">
                    {selectedProject.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start text-sm text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-600 mt-1.5 mr-2 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
