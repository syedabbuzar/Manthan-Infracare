import { useEffect } from "react";
import { motion } from "framer-motion";
import { Target, Flag, Users, Shield, Zap, TrendingUp } from "lucide-react";

export default function About() {
  useEffect(() => {
    document.title = "About Us | Manthan Infracare";
  }, []);

  const values = [
    { icon: Shield, title: "Integrity", desc: "Unwavering commitment to honest business practices." },
    { icon: Target, title: "Precision", desc: "Meticulous attention to detail in every pour and joint." },
    { icon: Users, title: "Collaboration", desc: "Working closely with clients, architects, and engineers." },
    { icon: Zap, title: "Innovation", desc: "Adopting modern tech to improve speed and safety." },
  ];

  return (
    <div className="w-full pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img src="/images/about-hero.png" alt="About Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/80"></div>
        </div>
        <div className="container relative z-10 px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4">Our Story</h1>
            <p className="text-xl text-primary font-medium tracking-wide">Building Nanded, Building India</p>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-serif font-bold mb-8">Established in Maharashtra, Delivering Excellence Worldwide</h2>
          <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
            <p>
              Manthan Infracare (OPC) Pvt. Ltd. was founded with a singular vision: to elevate the standard of infrastructure development in Maharashtra. Based in the historic city of Nanded, we bring decades of combined engineering expertise to every site we touch.
            </p>
            <p>
              We believe that a building is more than concrete and steel—it is a space where lives unfold and businesses thrive. Our motto, <strong>"You Dream It We Build It,"</strong> is a promise we make to every client, ensuring their vision is translated into reality with uncompromising quality and transparent dealings.
            </p>
          </div>
        </div>
      </section>

      {/* Vision Mission */}
      <section className="py-20 bg-card/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="p-8 rounded-2xl border border-primary/30 bg-background/50 backdrop-blur relative overflow-hidden">
              <div className="absolute top-0 right-0 text-9xl text-primary/5 font-serif -mt-8 -mr-4 select-none">V</div>
              <h3 className="text-2xl font-bold mb-4 text-primary flex items-center gap-3">
                <Flag className="w-6 h-6" /> Our Vision
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the most trusted and innovative infrastructure company in India, recognized for transforming urban landscapes while maintaining a steadfast commitment to sustainability and community development.
              </p>
            </div>
            <div className="p-8 rounded-2xl border border-primary/30 bg-background/50 backdrop-blur relative overflow-hidden">
              <div className="absolute top-0 right-0 text-9xl text-primary/5 font-serif -mt-8 -mr-4 select-none">M</div>
              <h3 className="text-2xl font-bold mb-4 text-primary flex items-center gap-3">
                <Target className="w-6 h-6" /> Our Mission
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To deliver robust, aesthetically pleasing, and highly functional construction projects on time and within budget, employing the latest technologies and ensuring the highest standards of safety for our workforce.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <div key={i} className="text-center p-6">
                <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                  <val.icon className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold mb-3">{val.title}</h4>
                <p className="text-muted-foreground">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-card/30 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-bold mb-16">Our Leadership</h2>
          <div className="max-w-sm mx-auto">
            <div className="rounded-xl overflow-hidden mb-6 border border-border">
              <img src="/images/founder.png" alt="Founder" className="w-full aspect-[4/5] object-cover" />
            </div>
            <h3 className="text-2xl font-bold text-primary">Director / Founder</h3>
            <p className="text-muted-foreground">Manthan Infracare</p>
          </div>
        </div>
      </section>
    </div>
  );
}
