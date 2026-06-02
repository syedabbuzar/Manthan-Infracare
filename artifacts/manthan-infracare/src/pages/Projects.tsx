import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Building, Calendar, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = ["All", "Residential", "Commercial", "Industrial", "Renovation"];

const projects = [
  { id: 1, image: "/images/project-res-1.png", title: "Skyline Residences", loc: "Ambika Nagar, Nanded", year: "2023", category: "Residential", status: "Completed", desc: "A luxury 15-story residential tower featuring modern amenities, sustainable materials, and advanced safety systems." },
  { id: 2, image: "/images/project-com-1.png", title: "Horizon Tech Park", loc: "MIDC Nanded", year: "2024", category: "Commercial", status: "Ongoing", desc: "State-of-the-art IT park with energy-efficient glass facades and open collaborative workspaces." },
  { id: 3, image: "/images/project-ind-1.png", title: "Apex Logistics Hub", loc: "Latur Highway", year: "2022", category: "Industrial", status: "Completed", desc: "A massive 50,000 sq ft warehousing facility designed for heavy vehicle movement and automated logistics." },
  { id: 4, image: "/images/project-res-2.png", title: "Oasis Villas", loc: "Taroda Naka, Nanded", year: "2024", category: "Residential", status: "Ongoing", desc: "Exclusive gated community of 25 premium villas with private landscaping." },
  { id: 5, image: "/images/project-com-2.png", title: "Metro Galleria", loc: "Shivaji Nagar", year: "2021", category: "Commercial", status: "Completed", desc: "Modern retail shopping complex serving central Nanded." },
  { id: 6, image: "/images/project-ind-2.png", title: "Pioneer Manufacturing", loc: "Nanded Industrial Area", year: "2023", category: "Industrial", status: "Completed", desc: "Custom-built manufacturing plant with specialized heavy machinery foundations." },
  { id: 7, image: "/images/project-ren-1.png", title: "Heritage Hotel Restoration", loc: "Vazirabad, Nanded", year: "2022", category: "Renovation", status: "Completed", desc: "Complete interior and structural renovation of a 40-year-old property." },
  { id: 8, image: "/images/project-res-3.png", title: "Green Meadows", loc: "CIDCO Nanded", year: "2020", category: "Residential", status: "Completed", desc: "Eco-friendly affordable housing project comprising 200 units." },
  { id: 9, image: "/images/project-ren-2.png", title: "City Plaza Revamp", loc: "Main Road, Nanded", year: "2024", category: "Renovation", status: "Ongoing", desc: "Facade modernization and structural strengthening of a commercial plaza." },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<any>(null);

  useEffect(() => {
    document.title = "Projects | Manthan Infracare";
  }, []);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  const stats = {
    total: projects.length,
    completed: projects.filter(p => p.status === "Completed").length,
    ongoing: projects.filter(p => p.status === "Ongoing").length,
  };

  return (
    <div className="w-full pt-20">
      <section className="relative py-24 bg-card/30 border-b border-border overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/stats-bg.png')] opacity-5 mix-blend-overlay"></div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white">Our Portfolio</h1>
            <p className="text-xl text-primary max-w-2xl mx-auto font-medium">A showcase of structural excellence across Maharashtra.</p>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b border-border bg-background">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="text-center">
              <div className="text-3xl font-serif font-bold text-primary">{stats.total}+</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Total Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-serif font-bold text-primary">{stats.completed}</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-serif font-bold text-primary">{stats.ongoing}</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Ongoing</div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full border text-sm font-medium transition-all ${
                  activeCategory === cat 
                    ? "bg-primary border-primary text-primary-foreground shadow-[0_0_15px_rgba(212,168,64,0.3)]" 
                    : "bg-transparent border-border text-muted-foreground hover:border-primary/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={project.id}
                  className="group cursor-pointer bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all hover:shadow-[0_0_20px_rgba(212,168,64,0.15)] flex flex-col"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors z-10"></div>
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute top-4 left-4 z-20 flex gap-2">
                      <span className="bg-background/80 backdrop-blur text-xs font-semibold px-3 py-1 rounded border border-white/10 uppercase tracking-wider text-white">
                        {project.category}
                      </span>
                      <span className={`text-xs font-semibold px-3 py-1 rounded border border-white/10 uppercase tracking-wider text-white backdrop-blur ${project.status === 'Completed' ? 'bg-green-500/20 text-green-300' : 'bg-primary/20 text-primary'}`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                      <MapPin className="w-4 h-4 text-primary" /> {project.loc}
                    </div>
                    <div className="mt-auto flex justify-between items-center pt-4 border-t border-border">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-primary" /> {project.year}
                      </div>
                      <span className="text-primary text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                        View Details <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-border rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-primary text-white rounded-full flex items-center justify-center backdrop-blur transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="aspect-[16/9] w-full relative">
                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
              </div>
              
              <div className="p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="bg-primary/20 text-primary text-sm font-semibold px-3 py-1 rounded border border-primary/30 uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                  <span className="bg-muted text-muted-foreground text-sm font-semibold px-3 py-1 rounded border border-border uppercase tracking-wider">
                    {selectedProject.status}
                  </span>
                  <span className="bg-muted text-muted-foreground text-sm font-semibold px-3 py-1 rounded border border-border uppercase tracking-wider flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> {selectedProject.year}
                  </span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">{selectedProject.title}</h2>
                
                <div className="flex items-center gap-2 text-muted-foreground text-lg mb-8 pb-8 border-b border-border">
                  <MapPin className="w-5 h-5 text-primary" /> {selectedProject.loc}
                </div>
                
                <h3 className="text-xl font-bold mb-4">Project Overview</h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  {selectedProject.desc}
                </p>

                <div className="grid sm:grid-cols-2 gap-6 bg-background rounded-xl p-6 border border-border">
                  <div>
                    <h4 className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Client</h4>
                    <p className="font-semibold">Private Developer</p>
                  </div>
                  <div>
                    <h4 className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Role</h4>
                    <p className="font-semibold">General Contractor</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
