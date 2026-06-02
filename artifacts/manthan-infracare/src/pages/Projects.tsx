import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Building, Calendar, ArrowRight, X } from "lucide-react";

const categories = ["All", "Residential", "Commercial", "Industrial", "Renovation"];

const projects = [
  { id: 1, image: "/images/project-res-1.png", title: "Skyline Residences", loc: "Ambika Nagar, Nanded", year: "2023", category: "Residential", status: "Completed", desc: "A luxury 15-story residential tower featuring modern amenities, sustainable materials, and advanced safety systems." },
  { id: 2, image: "/images/project-com-1.png", title: "Horizon Tech Park", loc: "MIDC Nanded", year: "2024", category: "Commercial", status: "Ongoing", desc: "State-of-the-art IT park with energy-efficient glass facades and open collaborative workspaces." },
  { id: 3, image: "/images/project-ind-1.png", title: "Apex Logistics Hub", loc: "Latur Highway", year: "2022", category: "Industrial", status: "Completed", desc: "A massive 50,000 sq ft warehousing facility designed for heavy vehicle movement and automated logistics." },
  { id: 4, image: "/images/project-res-2.png", title: "Oasis Villas", loc: "Taroda Naka, Nanded", year: "2024", category: "Residential", status: "Ongoing", desc: "Exclusive gated community of 25 premium villas with private landscaping and smart home features." },
  { id: 5, image: "/images/project-com-2.png", title: "Metro Galleria", loc: "Shivaji Nagar, Nanded", year: "2021", category: "Commercial", status: "Completed", desc: "Modern retail shopping complex serving central Nanded with 80+ outlets across 3 floors." },
  { id: 6, image: "/images/project-ind-2.png", title: "Pioneer Manufacturing", loc: "Nanded Industrial Area", year: "2023", category: "Industrial", status: "Completed", desc: "Custom-built manufacturing plant with specialized heavy machinery foundations and ETP." },
  { id: 7, image: "/images/project-ren-1.png", title: "Heritage Hotel Restoration", loc: "Vazirabad, Nanded", year: "2022", category: "Renovation", status: "Completed", desc: "Complete interior and structural renovation of a 40-year-old property, retaining its historic character." },
  { id: 8, image: "/images/project-res-3.png", title: "Green Meadows", loc: "CIDCO Nanded", year: "2020", category: "Residential", status: "Completed", desc: "Eco-friendly affordable housing project comprising 200 units with rainwater harvesting." },
  { id: 9, image: "/images/project-ren-2.png", title: "City Plaza Revamp", loc: "Main Road, Nanded", year: "2024", category: "Renovation", status: "Ongoing", desc: "Facade modernization and structural strengthening of a prominent commercial plaza." },
];

type Project = typeof projects[0];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    document.title = "Projects | Manthan Infracare";
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedProject]);

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const stats = {
    total: projects.length,
    completed: projects.filter((p) => p.status === "Completed").length,
    ongoing: projects.filter((p) => p.status === "Ongoing").length,
  };

  return (
    <div className="w-full pt-16">

      {/* ── Hero ── */}
      <section className="relative py-14 sm:py-18 md:py-20 bg-black/30 border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(212,168,64,0.07)_0%,transparent_60%)]" />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">Our Work</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 text-white">Our Portfolio</h1>
            <p className="text-sm sm:text-base md:text-lg text-primary/90 max-w-2xl mx-auto font-medium">
              A showcase of structural excellence across Maharashtra.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="border-b border-border bg-card/40">
        <div className="container mx-auto px-4 py-5 sm:py-6">
          <div className="flex justify-center gap-8 sm:gap-12 md:gap-20">
            {[
              { value: `${stats.total}+`, label: "Total Projects" },
              { value: stats.completed, label: "Completed" },
              { value: stats.ongoing, label: "Ongoing" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-serif font-bold text-primary">{s.value}</div>
                <div className="text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio ── */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4">

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 sm:mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-testid={`filter-${cat.toLowerCase()}`}
                className={`px-4 sm:px-6 py-1.5 sm:py-2 rounded-full border text-xs sm:text-sm font-medium transition-all ${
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
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={project.id}
                  className="group cursor-pointer bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(212,168,64,0.12)] flex flex-col"
                  onClick={() => setSelectedProject(project)}
                  data-testid={`card-project-${project.id}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10" />
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute top-3 left-3 z-20 flex gap-1.5">
                      <span className="text-[9px] sm:text-[10px] font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full backdrop-blur-sm bg-black/60 text-white/80 border border-white/10 uppercase tracking-wider">
                        {project.category}
                      </span>
                      <span className={`text-[9px] sm:text-[10px] font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full backdrop-blur-sm uppercase tracking-wider ${project.status === "Completed" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-primary/20 text-primary border border-primary/30"}`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-4 sm:p-5 md:p-6 flex-1 flex flex-col">
                    <h3 className="text-base sm:text-lg md:text-xl font-bold mb-1.5 group-hover:text-primary transition-colors">{project.title}</h3>
                    <div className="flex items-center gap-1.5 text-muted-foreground text-xs sm:text-sm mb-4">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-primary shrink-0" /> {project.loc}
                    </div>
                    <div className="mt-auto flex justify-between items-center pt-3 sm:pt-4 border-t border-border">
                      <div className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-primary" /> {project.year}
                      </div>
                      <span className="text-primary text-xs sm:text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                        Details <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ── Modal ── */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-border rounded-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-8 h-8 sm:w-10 sm:h-10 bg-black/60 hover:bg-primary text-white rounded-full flex items-center justify-center backdrop-blur transition-colors"
                data-testid="button-modal-close"
              >
                <X size={16} />
              </button>

              <div className="aspect-[16/9] w-full relative">
                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
              </div>

              <div className="p-5 sm:p-7 md:p-10">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
                  <span className="bg-primary/20 text-primary text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full border border-primary/30 uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                  <span className={`text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full border uppercase tracking-wider ${selectedProject.status === "Completed" ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" : "bg-primary/20 text-primary border-primary/30"}`}>
                    {selectedProject.status}
                  </span>
                  <span className="bg-muted text-muted-foreground text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full border border-border uppercase tracking-wider flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {selectedProject.year}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif font-bold mb-3">{selectedProject.title}</h2>

                <div className="flex items-center gap-2 text-muted-foreground text-sm sm:text-base mb-6 pb-5 sm:pb-6 border-b border-border">
                  <MapPin className="w-4 h-4 text-primary shrink-0" /> {selectedProject.loc}
                </div>

                <h3 className="text-base sm:text-lg font-bold mb-3">Project Overview</h3>
                <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6">
                  {selectedProject.desc}
                </p>

                <div className="grid grid-cols-2 gap-4 sm:gap-5 bg-background rounded-xl p-4 sm:p-6 border border-border">
                  <div>
                    <h4 className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider mb-1">Client</h4>
                    <p className="font-semibold text-sm sm:text-base">Private Developer</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider mb-1">Role</h4>
                    <p className="font-semibold text-sm sm:text-base">General Contractor</p>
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
