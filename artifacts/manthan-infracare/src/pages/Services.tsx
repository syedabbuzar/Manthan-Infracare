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
    features: ["Structural Engineering", "High-grade Materials", "Safety Compliance"],
  },
  {
    icon: Home,
    title: "Residential Projects",
    desc: "Custom homes and residential complexes designed for comfort, luxury, and durability.",
    features: ["Custom Villas", "Apartment Complexes", "Gated Communities"],
  },
  {
    icon: Briefcase,
    title: "Commercial Projects",
    desc: "Office buildings, retail spaces, and commercial hubs built to foster business growth.",
    features: ["Office Spaces", "Retail Outlets", "Shopping Malls"],
  },
  {
    icon: Factory,
    title: "Industrial Infrastructure",
    desc: "Warehouses, factories, and heavy industrial facilities engineered for operational efficiency.",
    features: ["Manufacturing Plants", "Warehousing", "Logistics Hubs"],
  },
  {
    icon: Wrench,
    title: "Renovation & Remodeling",
    desc: "Modernization and structural reinforcement of existing properties to enhance value.",
    features: ["Facade Updates", "Structural Reinforcement", "Interior Remodeling"],
  },
  {
    icon: Map,
    title: "Project Management",
    desc: "Comprehensive planning, execution, and delivery oversight to ensure project success.",
    features: ["Timeline Management", "Budget Control", "Quality Assurance"],
  },
  {
    icon: Star,
    title: "Civil Engineering Services",
    desc: "Expert civil engineering services for diverse infrastructure and land development needs.",
    features: ["Site Surveying", "Earthworks", "Drainage Systems"],
  },
  {
    icon: HardHat,
    title: "Turnkey Solutions",
    desc: "Complete concept-to-completion construction services. We handle the headaches so you don't have to.",
    features: ["Design & Build", "Permit Acquisition", "Final Handover"],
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
    <div className="w-full pt-16">

      {/* ── Hero ── */}
      <section className="relative py-16 sm:py-20 md:py-24 bg-black/30 border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,168,64,0.08)_0%,transparent_60%)]" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">What We Do</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 text-white">Our Services</h1>
            <p className="text-sm sm:text-base md:text-lg text-primary/90 max-w-2xl mx-auto font-medium">
              Expert engineering and construction solutions tailored for your scale and ambition.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Service Cards ── */}
      <section className="py-14 sm:py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group p-6 sm:p-7 md:p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,168,64,0.1)] relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-5 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                  <service.icon className="w-24 h-24 sm:w-28 sm:h-28" />
                </div>
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 sm:mb-5 border border-primary/20 group-hover:scale-110 transition-transform">
                  <service.icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-5 leading-relaxed">{service.desc}</p>
                <div className="space-y-2">
                  <h4 className="text-[10px] sm:text-xs font-semibold text-primary uppercase tracking-widest">Includes:</h4>
                  <ul className="space-y-1.5">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-xs sm:text-sm text-white/70">
                        <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary shrink-0" />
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

      {/* ── Process ── */}
      <section className="py-14 sm:py-20 md:py-24 bg-black/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 sm:mb-16">
            <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">How We Work</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-4">Our Process</h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">A systematic approach to turning your blueprint into reality.</p>
          </div>

          {/* Desktop horizontal */}
          <div className="hidden md:grid md:grid-cols-4 gap-6 lg:gap-8">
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
                  <div className="absolute top-10 left-[60%] right-[-40%] h-px bg-gradient-to-r from-primary/30 to-transparent" />
                )}
                <div className="w-16 h-16 lg:w-20 lg:h-20 mx-auto bg-background border-2 border-primary rounded-full flex items-center justify-center text-xl lg:text-2xl font-bold text-primary mb-5 relative z-10 shadow-[0_0_20px_rgba(212,168,64,0.2)]">
                  0{i + 1}
                </div>
                <h3 className="text-base lg:text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-xs lg:text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Mobile vertical */}
          <div className="md:hidden space-y-0 relative max-w-sm mx-auto">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 to-transparent" />
            {process.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5 pb-8 relative"
              >
                <div className="w-12 h-12 bg-background border-2 border-primary rounded-full flex items-center justify-center text-base font-bold text-primary relative z-10 shadow-[0_0_15px_rgba(212,168,64,0.2)] shrink-0">
                  0{i + 1}
                </div>
                <div className="pt-1">
                  <h3 className="text-base font-bold mb-1">{step.title}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-14 sm:py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-4 sm:mb-6">Have a Specific Requirement?</h2>
          <p className="text-muted-foreground mb-8 sm:mb-10 max-w-xl mx-auto text-sm sm:text-base md:text-lg">
            Our engineering team is ready to analyze your project needs and provide a comprehensive proposal.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm sm:text-base px-8 sm:px-10 h-12 sm:h-14 shadow-[0_0_20px_rgba(212,168,64,0.3)] gap-2 font-semibold"
              data-testid="button-services-contact"
            >
              Discuss Your Project <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
