import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Contact Us | Manthan Infracare";
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent Successfully!",
        description: "Our team will get back to you within 24 hours.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="w-full pt-16">

      {/* ── Hero ── */}
      <section className="py-12 sm:py-16 md:py-20 bg-black/30 text-center border-b border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,168,64,0.07)_0%,transparent_60%)] pointer-events-none" />
        <div className="container relative z-10 mx-auto px-4">
          <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">Get In Touch</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 text-white">Contact Us</h1>
          <p className="text-sm sm:text-base md:text-lg text-primary/90 max-w-xl mx-auto font-medium">
            Start your next big project with Manthan Infracare.
          </p>
        </div>
      </section>

      {/* ── Quick Actions ── */}
      <section className="py-6 sm:py-8 border-b border-border bg-card/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <a href="tel:+919860102144" data-testid="button-call" className="flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-secondary/20 border border-secondary/30 text-secondary hover:bg-secondary/30 transition-all font-semibold text-sm">
              <Phone className="w-4 h-4" /> Call Now: +91 9860102144
            </a>
            <a href="https://wa.me/919860102144" target="_blank" rel="noopener noreferrer" data-testid="button-whatsapp" className="flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366]/20 transition-all font-semibold text-sm">
              <FaWhatsapp size={16} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section className="py-12 sm:py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 xl:gap-24">

            {/* ── Form ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-card p-6 sm:p-8 md:p-10 rounded-2xl border border-border shadow-2xl order-1"
            >
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1.5">Send a Message</h2>
              <p className="text-muted-foreground text-sm sm:text-base mb-6 sm:mb-8">Fill out the form below and we'll reach out to discuss your project.</p>

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs sm:text-sm font-medium text-white/80">Full Name</label>
                    <Input required placeholder="John Doe" className="bg-background border-border focus-visible:ring-primary h-11 sm:h-12 text-sm" data-testid="input-name" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs sm:text-sm font-medium text-white/80">Phone Number</label>
                    <Input required type="tel" placeholder="+91 98765 43210" className="bg-background border-border focus-visible:ring-primary h-11 sm:h-12 text-sm" data-testid="input-phone" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs sm:text-sm font-medium text-white/80">Email Address</label>
                  <Input required type="email" placeholder="john@example.com" className="bg-background border-border focus-visible:ring-primary h-11 sm:h-12 text-sm" data-testid="input-email" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs sm:text-sm font-medium text-white/80">Service Required</label>
                    <Select required>
                      <SelectTrigger className="bg-background border-border focus:ring-primary h-11 sm:h-12 text-sm" data-testid="select-service">
                        <SelectValue placeholder="Select Service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="residential">Residential Construction</SelectItem>
                        <SelectItem value="commercial">Commercial Construction</SelectItem>
                        <SelectItem value="industrial">Industrial Infrastructure</SelectItem>
                        <SelectItem value="renovation">Renovation</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs sm:text-sm font-medium text-white/80">Budget Range</label>
                    <Select>
                      <SelectTrigger className="bg-background border-border focus:ring-primary h-11 sm:h-12 text-sm" data-testid="select-budget">
                        <SelectValue placeholder="Select Range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-50l">Under ₹50 Lakhs</SelectItem>
                        <SelectItem value="50l-1cr">₹50 Lakhs – ₹1 Cr</SelectItem>
                        <SelectItem value="1cr-5cr">₹1 Cr – ₹5 Cr</SelectItem>
                        <SelectItem value="above-5cr">Above ₹5 Cr</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs sm:text-sm font-medium text-white/80">Project Details</label>
                  <Textarea
                    required
                    placeholder="Tell us about your requirements, location, timeline..."
                    className="bg-background border-border focus-visible:ring-primary min-h-[100px] sm:min-h-[120px] resize-none text-sm"
                    data-testid="textarea-project"
                  />
                </div>

                <Button
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 sm:h-14 text-sm sm:text-base font-bold shadow-[0_0_20px_rgba(212,168,64,0.25)] gap-2"
                  data-testid="button-submit"
                >
                  {isSubmitting ? "Sending..." : "Submit Inquiry"}
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </motion.div>

            {/* ── Info & Map ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex flex-col gap-6 sm:gap-8 order-2"
            >
              <div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-5 sm:mb-7">Contact Information</h2>
                <div className="space-y-4 sm:space-y-5">
                  {[
                    {
                      icon: MapPin,
                      title: "Office Address",
                      content: "Opp. Ambika Mangal Karyalay,\nMor Chowk Main Road, Ambika Nagar,\nNanded, Maharashtra 431603, India",
                      isMultiline: true,
                    },
                    {
                      icon: Phone,
                      title: "Phone",
                      content: "+91 9860102144",
                      href: "tel:+919860102144",
                    },
                    {
                      icon: Mail,
                      title: "Email",
                      content: "info@manthaninfracare.com",
                      href: "mailto:info@manthaninfracare.com",
                    },
                    {
                      icon: Clock,
                      title: "Business Hours",
                      content: "Monday – Saturday: 9:00 AM – 7:00 PM\nSunday: Closed",
                      isMultiline: true,
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3 sm:gap-4 items-start">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0 border border-primary/20">
                        <item.icon size={18} />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base mb-0.5">{item.title}</h4>
                        {item.isMultiline ? (
                          <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed whitespace-pre-line">{item.content}</p>
                        ) : (
                          <a href={item.href} className="text-muted-foreground text-xs sm:text-sm hover:text-primary transition-colors">
                            {item.content}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-border h-56 sm:h-72 lg:h-80 shadow-xl">
                <iframe
                  src="https://maps.google.com/maps?q=Mor+Chowk,+Ambika+Nagar,+Nanded,+Maharashtra&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(80%) grayscale(20%)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Manthan Infracare Location"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
