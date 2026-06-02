import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Building, Home as HomeIcon, Factory, Wrench, Briefcase, Map, Star, Shield, HardHat, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  { icon: Building, title: "Building Construction", desc: "End-to-end commercial and residential building construction with modern techniques." },
  { icon: HomeIcon, title: "Residential Projects", desc: "Custom homes and residential complexes designed for comfort and durability." },
  { icon: Briefcase, title: "Commercial Projects", desc: "Office buildings, retail spaces, and commercial hubs." },
  { icon: Factory, title: "Industrial Infrastructure", desc: "Warehouses, factories, and heavy industrial facilities." },
  { icon: Wrench, title: "Renovation", desc: "Modernization and structural reinforcement of existing properties." },
  { icon: Map, title: "Project Management", desc: "Comprehensive planning, execution, and delivery oversight." },
  { icon: Star, title: "Civil Engineering", desc: "Expert civil engineering services for diverse infrastructure needs." },
  { icon: HardHat, title: "Turnkey Solutions", desc: "Complete concept-to-completion construction services." },
];

const projects = [
  { image: "/images/project-res-1.png", title: "Skyline Residences", loc: "Nanded", year: "2023", status: "Completed" },
  { image: "/images/project-com-1.png", title: "Horizon Tech Park", loc: "MIDC Nanded", year: "2024", status: "Ongoing" },
  { image: "/images/project-ind-1.png", title: "Apex Logistics Hub", loc: "Latur", year: "2022", status: "Completed" },
];

export default function Home() {
  useEffect(() => {
    document.title = "Manthan Infracare | You Dream It We Build It";
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.png" alt="Construction Site" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        </div>
        
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Nanded's Premier Infrastructure Partner
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
              Building Tomorrow's <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">Infrastructure</span> Today
            </h1>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl font-light">
              You Dream It We Build It. Delivering excellence in residential, commercial, and industrial construction across Maharashtra.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 h-auto shadow-[0_0_20px_rgba(212,168,64,0.3)]">
                  Get Free Consultation
                </Button>
              </Link>
              <Link href="/projects">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 text-lg px-8 py-6 h-auto">
                  View Our Projects
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 relative border-y border-border">
        <div className="absolute inset-0 z-0 opacity-20">
          <img src="/images/stats-bg.png" alt="Texture" className="w-full h-full object-cover" />
        </div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border">
            {[
              { value: "150+", label: "Projects Completed" },
              { value: "10+", label: "Years Experience" },
              { value: "200+", label: "Happy Clients" },
              { value: "25", label: "Ongoing Projects" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center px-4"
              >
                <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm md:text-base text-muted-foreground uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-primary font-semibold tracking-widest uppercase mb-2">About Us</h2>
              <h3 className="text-4xl font-serif font-bold mb-6">A Legacy of Quality & Trust in Maharashtra</h3>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Manthan Infracare (OPC) Pvt. Ltd. is an industry-leading construction firm based in Nanded. With a commitment to modern technology, uncompromising safety, and timely delivery, we transform ambitious blueprints into enduring structures.
              </p>
              <ul className="space-y-4 mb-8">
                {["ISO Certified Quality Standards", "Expert Engineering Team", "Transparent Pricing Model"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="text-primary w-5 h-5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about">
                <Button className="group gap-2">
                  Discover Our Story <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
              <img src="/images/about-snippet.png" alt="Building Construction" className="relative z-10 rounded-lg shadow-2xl border border-white/10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-card/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-primary font-semibold tracking-widest uppercase mb-2">Our Expertise</h2>
            <h3 className="text-4xl font-serif font-bold mb-4">Comprehensive Construction Services</h3>
            <p className="text-muted-foreground">From foundational earthwork to elegant finishing, we handle every aspect of your infrastructure needs.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-all hover:shadow-[0_0_30px_rgba(212,168,64,0.1)] relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <service.icon className="w-24 h-24" />
                </div>
                <service.icon className="w-10 h-10 text-primary mb-4" />
                <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-primary font-semibold tracking-widest uppercase mb-2">Featured Work</h2>
              <h3 className="text-4xl font-serif font-bold">Landmark Projects</h3>
            </div>
            <Link href="/projects">
              <Button variant="outline" className="gap-2">
                View All Projects <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg mb-4 aspect-[4/3] border border-border">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="bg-background/80 backdrop-blur text-xs font-semibold px-3 py-1 rounded border border-white/10 uppercase tracking-wider">
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{project.title}</h4>
                    <p className="text-muted-foreground text-sm flex items-center gap-2">
                      <Map className="w-4 h-4" /> {project.loc}
                    </p>
                  </div>
                  <div className="text-primary font-serif font-bold">{project.year}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/stats-bg.png')] opacity-10 mix-blend-overlay"></div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground mb-6">Ready to Start Your Project?</h2>
          <p className="text-primary-foreground/80 text-xl max-w-2xl mx-auto mb-10">Let's discuss how we can turn your architectural dreams into reality.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="bg-background text-foreground hover:bg-background/90 text-lg px-8">
                Contact Us Now
              </Button>
            </Link>
            <a href="tel:+919860102144">
              <Button size="lg" variant="outline" className="border-background text-primary-foreground hover:bg-background/10 text-lg px-8">
                Call +91 9860102144
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
