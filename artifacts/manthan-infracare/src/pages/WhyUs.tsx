import { useEffect } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Clock, Coins, Lightbulb, HardHat, Award, Check, X } from "lucide-react";

const features = [
  { icon: HardHat, title: "Experienced Team", desc: "Our engineers and project managers bring decades of combined experience across diverse construction sectors in Maharashtra." },
  { icon: ShieldCheck, title: "Quality Assurance", desc: "We adhere strictly to ISO standards, ensuring every structural element exceeds safety and durability requirements." },
  { icon: Clock, title: "Timely Delivery", desc: "Advanced project management tools allow us to consistently meet deadlines without compromising on craftsmanship." },
  { icon: Coins, title: "Transparent Pricing", desc: "No hidden costs. We provide detailed, itemized estimations upfront so you can budget with confidence." },
  { icon: Lightbulb, title: "Modern Technology", desc: "From advanced surveying equipment to eco-friendly materials, we leverage modern tech for better builds." },
  { icon: Award, title: "Safety Standards", desc: "A zero-harm policy is implemented on all our sites, protecting our workforce and your investment." },
];

const criteria = [
  "Detailed Upfront Quotations",
  "Dedicated Project Manager",
  "ISO Quality Standards",
  "Strict Safety Protocols",
  "Modern Machinery & Tools",
  "Post-Construction Support",
  "Guaranteed Timelines",
  "Transparent Material Sourcing",
];

export default function WhyUs() {
  useEffect(() => {
    document.title = "Why Choose Us | Manthan Infracare";
  }, []);

  return (
    <div className="w-full pt-16">

      {/* ── Hero ── */}
      <section className="relative py-16 sm:py-20 md:py-24 border-b border-border overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/why-us.png" alt="Blueprint" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background backdrop-blur-[1px]" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">Our Differentiators</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 text-white">Why Choose Manthan</h1>
            <p className="text-sm sm:text-base md:text-lg text-primary/90 max-w-xl mx-auto font-medium">
              What sets us apart in the competitive construction landscape of Maharashtra.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Feature Cards ── */}
      <section className="py-14 sm:py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 sm:p-8 rounded-2xl bg-card border border-border relative overflow-hidden group hover:border-primary/50 transition-all hover:shadow-[0_0_30px_rgba(212,168,64,0.08)]"
              >
                <div className="absolute top-0 right-0 p-4 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                  <feature.icon className="w-20 h-20 sm:w-24 sm:h-24" />
                </div>
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4 sm:mb-6 border border-primary/20 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Comparison Table ── */}
      <section className="py-14 sm:py-20 md:py-24 bg-black/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 sm:mb-16">
            <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">Side by Side</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-4">The Manthan Advantage</h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">See how we compare against standard contractors.</p>
          </div>

          {/* Desktop Table */}
          <div className="hidden sm:block max-w-4xl mx-auto bg-background rounded-2xl border border-border overflow-hidden shadow-2xl">
            <div className="grid grid-cols-3 text-center border-b border-border">
              <div className="p-5 md:p-6 text-left text-muted-foreground font-semibold text-sm md:text-base">Criteria</div>
              <div className="p-5 md:p-6 bg-primary/10 text-primary border-x border-border font-bold text-sm md:text-base">Manthan Infracare</div>
              <div className="p-5 md:p-6 text-muted-foreground font-semibold text-sm md:text-base">Other Contractors</div>
            </div>

            {criteria.map((item, i) => (
              <div key={i} className="grid grid-cols-3 text-center border-b border-border last:border-0 hover:bg-white/[0.02] transition-colors">
                <div className="p-4 md:p-5 text-left font-medium text-sm md:text-base">{item}</div>
                <div className="p-4 md:p-5 bg-primary/5 border-x border-border flex justify-center items-center">
                  <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-primary" />
                  </div>
                </div>
                <div className="p-4 md:p-5 flex justify-center items-center">
                  <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                    <X className="w-3.5 h-3.5 text-muted-foreground/50" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Cards */}
          <div className="sm:hidden space-y-3 max-w-md mx-auto">
            {criteria.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between p-4 rounded-xl bg-card border border-border"
              >
                <span className="text-sm font-medium pr-4">{item}</span>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-primary" />
                  </div>
                </div>
              </motion.div>
            ))}
            <p className="text-center text-xs text-muted-foreground pt-2">Manthan Infracare delivers on all of the above. Most contractors don't.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
