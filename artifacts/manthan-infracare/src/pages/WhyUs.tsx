import { useEffect } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Clock, Coins, Lightbulb, HardHat, Award, Check } from "lucide-react";

const features = [
  { icon: HardHat, title: "Experienced Team", desc: "Our engineers and project managers bring decades of combined experience across diverse construction sectors in Maharashtra." },
  { icon: ShieldCheck, title: "Quality Assurance", desc: "We adhere strictly to ISO standards, ensuring every structural element exceeds safety and durability requirements." },
  { icon: Clock, title: "Timely Delivery", desc: "Advanced project management tools allow us to consistently meet deadlines without compromising on craftsmanship." },
  { icon: Coins, title: "Transparent Pricing", desc: "No hidden costs. We provide detailed, itemized estimations upfront so you can budget with confidence." },
  { icon: Lightbulb, title: "Modern Technology", desc: "From advanced surveying equipment to eco-friendly materials, we leverage modern tech for better builds." },
  { icon: Award, title: "Safety Standards", desc: "A zero-harm policy is implemented on all our sites, protecting our workforce and your investment." }
];

export default function WhyUs() {
  useEffect(() => {
    document.title = "Why Choose Us | Manthan Infracare";
  }, []);

  return (
    <div className="w-full pt-20">
      <section className="relative py-24 border-b border-border overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/why-us.png" alt="Blueprint" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white">Why Choose Manthan</h1>
            <p className="text-xl text-primary max-w-2xl mx-auto font-medium">What sets us apart in the competitive construction landscape of Maharashtra.</p>
          </motion.div>
        </div>
      </section>
      
      {/* Features */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-card border border-border relative overflow-hidden group"
              >
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 border border-primary/20 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-24 bg-card/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">The Manthan Advantage</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">See how we compare against standard contractors.</p>
          </div>

          <div className="max-w-4xl mx-auto bg-background rounded-2xl border border-border overflow-hidden shadow-2xl">
            <div className="grid grid-cols-3 text-center border-b border-border font-bold text-lg">
              <div className="p-6 text-left text-muted-foreground">Criteria</div>
              <div className="p-6 bg-primary/10 text-primary border-x border-border">Manthan Infracare</div>
              <div className="p-6 text-muted-foreground">Other Contractors</div>
            </div>
            
            {[
              "Detailed Upfront Quotations",
              "Dedicated Project Manager",
              "ISO Quality Standards",
              "Strict Safety Protocols",
              "Modern Machinery",
              "Post-Construction Support",
              "Guaranteed Timelines",
              "Transparent Material Sourcing"
            ].map((criteria, i) => (
              <div key={i} className="grid grid-cols-3 text-center border-b border-border last:border-0 hover:bg-card/50 transition-colors">
                <div className="p-4 md:p-6 text-left font-medium">{criteria}</div>
                <div className="p-4 md:p-6 bg-primary/5 border-x border-border flex justify-center items-center">
                  <Check className="w-6 h-6 text-primary" />
                </div>
                <div className="p-4 md:p-6 flex justify-center items-center">
                  <div className="w-4 h-px bg-muted-foreground/50"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
