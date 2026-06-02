import { useEffect } from "react";
import { motion } from "framer-motion";
import { Target, Flag, Users, Shield, Zap, TrendingUp, Award } from "lucide-react";

const values = [
  { icon: Shield, title: "Integrity", desc: "Unwavering commitment to honest business practices and transparent dealings." },
  { icon: Target, title: "Precision", desc: "Meticulous attention to detail in every pour, joint, and finishing touch." },
  { icon: Users, title: "Collaboration", desc: "Working closely with clients, architects, and engineers toward shared goals." },
  { icon: Zap, title: "Innovation", desc: "Adopting modern technologies to improve speed, safety, and outcomes." },
  { icon: TrendingUp, title: "Excellence", desc: "Consistently pushing beyond industry benchmarks on every project." },
  { icon: Award, title: "Accountability", desc: "Taking ownership from groundbreaking to handover — no exceptions." },
];

const timeline = [
  { year: "2014", title: "Company Founded", desc: "Manthan Infracare established in Nanded with a vision to transform infrastructure in Marathwada." },
  { year: "2016", title: "First Major Project", desc: "Delivered our first commercial complex — setting the benchmark for quality and on-time delivery." },
  { year: "2018", title: "Regional Expansion", desc: "Expanded operations across Latur, Osmanabad, and Aurangabad districts." },
  { year: "2020", title: "100 Projects Milestone", desc: "Crossed the landmark of 100 completed projects with zero structural defect complaints." },
  { year: "2022", title: "Industrial Division", desc: "Launched a dedicated industrial construction vertical for warehousing and manufacturing facilities." },
  { year: "2024", title: "150+ Projects", desc: "Today we stand at 150+ completed projects and 25 ongoing, serving clients across Maharashtra." },
];

export default function About() {
  useEffect(() => {
    document.title = "About Us | Manthan Infracare";
  }, []);

  return (
    <div className="w-full pt-16">

      {/* ── Hero ── */}
      <section className="relative h-[45vh] sm:h-[55vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/about-hero.png" alt="About Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-background" />
        </div>
        <div className="container relative z-10 px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">Who We Are</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-4">Our Story</h1>
            <p className="text-base sm:text-lg md:text-xl text-primary/90 font-medium">Building Nanded, Building India</p>
          </motion.div>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className="py-14 sm:py-20 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-6 sm:mb-8 leading-tight">
            Established in Maharashtra,<br className="hidden sm:block" /> Delivering Excellence Everywhere
          </h2>
          <div className="space-y-5 text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed">
            <p>
              Manthan Infracare (OPC) Pvt. Ltd. was founded with a singular vision: to elevate the standard of infrastructure development in Maharashtra. Based in the historic city of Nanded, we bring decades of combined engineering expertise to every site we touch.
            </p>
            <p>
              We believe that a building is more than concrete and steel — it is a space where lives unfold and businesses thrive. Our motto, <strong className="text-white">"You Dream It We Build It,"</strong> is a promise we make to every client, ensuring their vision is translated into reality with uncompromising quality and transparent dealings.
            </p>
          </div>
        </div>
      </section>

      {/* ── Vision & Mission ── */}
      <section className="py-14 sm:py-20 bg-black/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 gap-5 sm:gap-8 max-w-5xl mx-auto">
            {[
              {
                letter: "V",
                icon: Flag,
                label: "Our Vision",
                text: "To be the most trusted and innovative infrastructure company in India, recognized for transforming urban landscapes while maintaining a steadfast commitment to sustainability and community development.",
              },
              {
                letter: "M",
                icon: Target,
                label: "Our Mission",
                text: "To deliver robust, aesthetically pleasing, and highly functional construction projects on time and within budget, employing the latest technologies and ensuring the highest standards of safety for our workforce.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="p-6 sm:p-8 rounded-2xl border border-primary/30 bg-background/60 backdrop-blur relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 text-7xl sm:text-9xl text-primary/5 font-serif -mt-4 -mr-2 select-none pointer-events-none">
                  {item.letter}
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 text-primary flex items-center gap-2 sm:gap-3">
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                  {item.label}
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="py-14 sm:py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 sm:mb-16">
            <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">What We Stand For</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {values.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center p-4 sm:p-6 rounded-xl bg-card border border-border hover:border-primary/40 transition-all group"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform border border-primary/20">
                  <val.icon className="w-5 h-5 sm:w-7 sm:h-7" />
                </div>
                <h4 className="text-sm sm:text-base font-bold mb-1 sm:mb-2">{val.title}</h4>
                <p className="text-muted-foreground text-xs hidden sm:block">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-14 sm:py-20 md:py-24 bg-black/30 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 sm:mb-16">
            <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">Our Journey</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold">A Decade of Excellence</h2>
          </div>

          <div className="max-w-3xl mx-auto relative">
            <div className="absolute left-4 sm:left-1/2 sm:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />

            <div className="space-y-8 sm:space-y-0">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: 0.1 }}
                  className={`relative flex gap-4 sm:gap-0 sm:items-center sm:mb-12 ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}
                >
                  {/* Mobile layout */}
                  <div className="flex flex-col items-center sm:hidden">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold z-10 shadow-[0_0_12px_rgba(212,168,64,0.5)] shrink-0" />
                  </div>

                  {/* Content card */}
                  <div className={`flex-1 sm:w-[calc(50%-2rem)] sm:flex-none pl-2 sm:pl-0 ${i % 2 === 0 ? "sm:pr-10 sm:text-right" : "sm:pl-10"}`}>
                    <div className="bg-card border border-border rounded-xl p-4 sm:p-5 hover:border-primary/40 transition-colors">
                      <div className="text-primary font-serif font-bold text-xl sm:text-2xl mb-1">{item.year}</div>
                      <div className="font-bold text-sm sm:text-base mb-1">{item.title}</div>
                      <div className="text-muted-foreground text-xs sm:text-sm">{item.desc}</div>
                    </div>
                  </div>

                  {/* Desktop center dot */}
                  <div className="hidden sm:flex items-center justify-center w-16 shrink-0 relative z-10">
                    <div className="w-4 h-4 rounded-full bg-primary shadow-[0_0_12px_rgba(212,168,64,0.6)] border-2 border-background" />
                  </div>

                  {/* Empty spacer for alternating layout */}
                  <div className="hidden sm:block sm:w-[calc(50%-2rem)] sm:flex-none" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section className="py-14 sm:py-20 md:py-24 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">Leadership</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-10 sm:mb-16">Our Management</h2>
          <div className="max-w-xs mx-auto">
            <div className="rounded-2xl overflow-hidden mb-5 border border-border shadow-[0_0_30px_rgba(212,168,64,0.1)]">
              <img src="/images/founder.png" alt="Founder" className="w-full aspect-[4/5] object-cover" />
            </div>
            <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-2">Founder & Director</div>
            <h3 className="text-xl sm:text-2xl font-bold">Manthan Infracare</h3>
            <p className="text-muted-foreground text-sm mt-1">Nanded, Maharashtra</p>
          </div>
        </div>
      </section>
    </div>
  );
}
