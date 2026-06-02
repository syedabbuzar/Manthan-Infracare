import { useEffect } from "react";
import { motion } from "framer-motion";
import { Building, Home, Briefcase, Factory, Wrench, Map, Star, HardHat, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const services = [
  { 
    icon: Building, 
    title: "Building Construction", 
    desc: "End-to-end building construction with modern techniques. We handle everything from foundation to finishing.",
    features: ["Structural Engineering", "High-grade Materials", "Safety Compliance"]
  },
  { 
    icon: Home, 
    title: "Residential Projects", 
    desc: "Custom homes and residential complexes designed for comfort, luxury, and durability.",
    features: ["Custom Villas", "Apartment Complexes", "Gated Communities"]
  },
  { 
    icon: Briefcase, 
    title: "Commercial Projects", 
    desc: "Office buildings, retail spaces, and commercial hubs built to foster business growth.",
    features: ["Office Spaces", "Retail Outlets", "Shopping Malls"]
  },
  { 
    icon: Factory, 
    title: "Industrial Infrastructure", 
    desc: "Warehouses, factories, and heavy industrial facilities engineered for operational efficiency.",
    features: ["Manufacturing Plants", "Warehousing", "Logistics Hubs"]
  },
  { 
    icon: Wrench, 
    title: "Renovation & Remodeling", 
    desc: "Modernization and structural reinforcement of existing properties to enhance value.",
    features: ["Facade Updates", "Structural Reinforcement", "Interior Remodeling"]
  },
  { 
    icon: Map, 
    title: "Project Management", 
    desc: "Comprehensive planning, execution, and delivery oversight to ensure project success.",
    features: ["Timeline Management", "Budget Control", "Quality Assurance"]
  },
  { 
    icon: Star, 
    title: "Civil Engineering Services", 
    desc: "Expert civil engineering services for diverse infrastructure and land development needs.",
    features: ["Site Surveying", "Earthworks", "Drainage Systems"]
  },
  { 
    icon: HardHat, 
    title: "Turnkey Solutions", 
    desc: "Complete concept-to-completion construction services. We handle the headaches so you don't have to.",
    features: ["Design & Build", "Permit Acquisition", "Final Handover"]
  },
];

const process = [
  { title: "Discovery", desc: "Understanding your vision, requirements, and constraints." },
  { title: "Planning", desc: "Detailed architectural and engineering blueprints with clear timelines." },
  { title: "Execution", desc: "Rigorous construction phase with stringent quality control." },
  { title: "Delivery", desc: "Final inspection and handover of your completed project." },
];

export default function Services() {
  useEffect(() => {
    document.title = "Services | Manthan Infracare";
  }, []);

  return (
    <div className="w-full pt-20">
      <section className="relative py-24 bg-card/30 border-b border-border overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/stats-bg.png')] opacity-5 mix-blend-overlay"></div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white">Our Services</h1>
            <p className="text-xl text-primary max-w-2xl mx-auto font-medium">Expert engineering and construction solutions tailored for your scale and ambition.</p>
          </motion.div>
        </div>
      </section>
      
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-[0_0_30px_rgba(212,168,64,0.1)] relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                  <service.icon className="w-32 h-32" />
                </div>
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 border border-primary/20">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.desc}</p>
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wider">Why Manthan:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Our Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">A systematic approach to turning your blueprint into reality.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {process.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center relative"
              >
                {i < process.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] right-[-40%] h-[2px] bg-primary/20">
                    <div className="absolute right-0 top-[-4px] w-2 h-2 rounded-full bg-primary/50"></div>
                  </div>
                )}
                <div className="w-20 h-20 mx-auto bg-background border-2 border-primary rounded-full flex items-center justify-center text-2xl font-bold text-primary mb-6 relative z-10 shadow-[0_0_15px_rgba(212,168,64,0.2)]">
                  0{i + 1}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold mb-6">Have a Specific Requirement?</h2>
          <p className="text-muted-foreground mb-10 max-w-2xl mx-auto text-lg">Our engineering team is ready to analyze your project needs and provide a comprehensive proposal.</p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-10 py-6 h-auto shadow-[0_0_20px_rgba(212,168,64,0.3)] gap-2">
              Discuss Your Project <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
