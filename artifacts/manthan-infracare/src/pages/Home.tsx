import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ChevronRight, Building, Home as HomeIcon, Factory, Wrench, Briefcase, Map, Star, HardHat, CheckCircle2, Quote, Phone } from "lucide-react";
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
  { image: "/images/project-res-1.png", title: "Skyline Residences", loc: "Nanded", year: "2023", status: "Completed", category: "Residential" },
  { image: "/images/project-com-1.png", title: "Horizon Tech Park", loc: "MIDC Nanded", year: "2024", status: "Ongoing", category: "Commercial" },
  { image: "/images/project-ind-1.png", title: "Apex Logistics Hub", loc: "Latur", year: "2022", status: "Completed", category: "Industrial" },
];

const testimonials = [
  {
    name: "Rajesh Kulkarni",
    role: "Real Estate Developer, Nanded",
    quote: "Manthan Infracare delivered our 12-storey residential complex 3 weeks ahead of schedule. The quality of construction and transparency in billing was exceptional.",
    rating: 5,
  },
  {
    name: "Suresh Patil",
    role: "Business Owner, Latur",
    quote: "We engaged Manthan for our warehouse facility and the results exceeded every expectation. Professional team, zero safety incidents, and on budget.",
    rating: 5,
  },
  {
    name: "Priya Deshmukh",
    role: "Architect, Aurangabad",
    quote: "As an architect, I've collaborated with many contractors. Manthan's attention to design detail and willingness to work closely with the design team is unmatched.",
    rating: 5,
  },
];

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <div ref={ref} className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-1">
      {count}{suffix}
    </div>
  );
}

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    document.title = "Manthan Infracare | You Dream It We Build It";
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.png" alt="Construction Site" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs sm:text-sm font-semibold mb-5 sm:mb-7 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Nanded's Premier Infrastructure Partner
            </motion.div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-white leading-[1.1] mb-5 sm:mb-7">
              Building{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-300 to-primary">
                Tomorrow's
              </span>
              <br />
              Infrastructure Today
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-white/70 mb-8 max-w-xl font-light leading-relaxed">
              You Dream It We Build It. Delivering excellence in residential, commercial, and industrial construction across Maharashtra.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 text-base px-6 sm:px-8 h-12 sm:h-14 shadow-[0_0_25px_rgba(212,168,64,0.4)] hover:shadow-[0_0_40px_rgba(212,168,64,0.5)] transition-all font-semibold"
                  data-testid="button-hero-consultation"
                >
                  Get Free Consultation
                </Button>
              </Link>
              <Link href="/projects">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 hover:border-primary text-base px-6 sm:px-8 h-12 sm:h-14 backdrop-blur-sm transition-all"
                  data-testid="button-hero-projects"
                >
                  View Our Projects <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-1 text-white/40 text-xs"
        >
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-primary/50" />
          <span className="tracking-widest uppercase text-[10px]">Scroll</span>
        </motion.div>
      </section>

      {/* ── Stats ── */}
      <section className="py-16 sm:py-20 relative border-y border-border bg-black/40">
        <div className="absolute inset-0 z-0 opacity-10">
          <img src="/images/stats-bg.png" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {[
              { value: 150, suffix: "+", label: "Projects Completed" },
              { value: 10, suffix: "+", label: "Years Experience" },
              { value: 200, suffix: "+", label: "Happy Clients" },
              { value: 25, suffix: "", label: "Ongoing Projects" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center px-2 sm:px-4 relative"
              >
                {i < 3 && (
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-10 bg-border" />
                )}
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                <div className="text-xs sm:text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About Snippet ── */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">About Us</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-5 leading-tight">
                A Legacy of Quality &amp; Trust in Maharashtra
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base md:text-lg mb-6 leading-relaxed">
                Manthan Infracare (OPC) Pvt. Ltd. is an industry-leading construction firm based in Nanded. With a commitment to modern technology, uncompromising safety, and timely delivery, we transform ambitious blueprints into enduring structures.
              </p>
              <ul className="space-y-3 mb-8">
                {["ISO Certified Quality Standards", "Expert Engineering Team", "Transparent Pricing Model"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm sm:text-base text-white/80">
                    <CheckCircle2 className="text-primary w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about">
                <Button className="group gap-2 h-11 px-6">
                  Discover Our Story <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full" />
              <div className="absolute -top-3 -left-3 w-16 h-16 sm:w-24 sm:h-24 border-t-2 border-l-2 border-primary/50 rounded-tl-lg" />
              <div className="absolute -bottom-3 -right-3 w-16 h-16 sm:w-24 sm:h-24 border-b-2 border-r-2 border-primary/50 rounded-br-lg" />
              <img
                src="/images/about-snippet.png"
                alt="Building Construction"
                className="relative z-10 rounded-lg shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-16 sm:py-24 bg-black/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">Our Expertise</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-4">Comprehensive Construction Services</h2>
            <p className="text-muted-foreground text-sm sm:text-base">From foundational earthwork to elegant finishing, we handle every aspect of your infrastructure needs.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group p-5 sm:p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,168,64,0.1)] relative overflow-hidden cursor-default"
              >
                <div className="absolute top-0 right-0 p-3 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity">
                  <service.icon className="w-20 h-20 sm:w-24 sm:h-24" />
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <h3 className="text-base sm:text-lg font-bold mb-2 sm:mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/services">
              <Button variant="outline" className="gap-2 border-primary/40 text-primary hover:bg-primary/10">
                View All Services <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Projects ── */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 sm:mb-12 gap-4">
            <div>
              <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-2">Featured Work</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold">Landmark Projects</h2>
            </div>
            <Link href="/projects">
              <Button variant="outline" className="gap-2 shrink-0 text-sm">
                View All <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-xl mb-4 aspect-[4/3] border border-border">
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors duration-500 z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-3 left-3 z-20 flex gap-2">
                    <span className={`text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm ${project.status === "Completed" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-primary/20 text-primary border border-primary/30"}`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 z-20">
                    <span className="text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full bg-black/60 backdrop-blur text-white/70 border border-white/10">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold mb-1 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-muted-foreground text-xs sm:text-sm flex items-center gap-1">
                      <Map className="w-3 h-3" /> {project.loc}
                    </p>
                  </div>
                  <div className="text-primary font-serif font-bold text-sm">{project.year}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-16 sm:py-24 bg-black/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">Our Advantage</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold">Why Choose Manthan Infracare</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10">
            {[
              { icon: HardHat, title: "Experienced Team", desc: "Decades of combined engineering expertise across Maharashtra." },
              { icon: CheckCircle2, title: "Quality Assurance", desc: "ISO-aligned standards ensuring every project exceeds expectations." },
              { icon: Star, title: "Timely Delivery", desc: "Advanced project management for on-time, on-budget delivery." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 p-5 sm:p-6 rounded-xl bg-background border border-border hover:border-primary/40 transition-all group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/why-choose-us">
              <Button variant="outline" className="gap-2 border-primary/40 text-primary hover:bg-primary/10">
                See Full Comparison <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">Client Stories</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${i === activeTestimonial ? "bg-primary/10 border-primary/40 shadow-[0_0_30px_rgba(212,168,64,0.12)]" : "bg-card border-border"}`}
              >
                <Quote className="w-8 h-8 text-primary/40 mb-4" />
                <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-sm">{t.name}</div>
                    <div className="text-muted-foreground text-xs">{t.role}</div>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-3 h-3 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`rounded-full transition-all ${i === activeTestimonial ? "w-6 h-2 bg-primary" : "w-2 h-2 bg-border hover:bg-primary/50"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact CTA ── */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,168,64,0.12)_0%,transparent_60%)]" />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-4">Start Building</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-5 sm:mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-white/60 text-sm sm:text-base md:text-lg max-w-xl mx-auto mb-8 sm:mb-10">
              Let's discuss how we can turn your architectural dreams into reality. Our team is ready to help.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 h-12 sm:h-14 font-semibold shadow-[0_0_25px_rgba(212,168,64,0.4)]"
                  data-testid="button-cta-contact"
                >
                  Contact Us Now
                </Button>
              </Link>
              <a href="tel:+919860102144">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-primary/40 text-white hover:bg-primary/10 text-base px-8 h-12 sm:h-14 gap-2"
                  data-testid="button-cta-call"
                >
                  <Phone className="w-4 h-4" /> +91 9860102144
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
