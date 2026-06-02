import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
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
    // Simulate API call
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
    <div className="w-full pt-20">
      <section className="py-24 bg-card/30 text-center border-b border-border">
        <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white">Contact Us</h1>
        <p className="text-xl text-primary max-w-2xl mx-auto font-medium">Start your next big project with Manthan Infracare.</p>
      </section>
      
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
            
            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-card p-8 md:p-10 rounded-3xl border border-border shadow-2xl"
            >
              <h2 className="text-3xl font-bold mb-2">Send a Message</h2>
              <p className="text-muted-foreground mb-8">Fill out the form below and we'll reach out to discuss your project.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <Input required placeholder="John Doe" className="bg-background border-border focus-visible:ring-primary h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone Number</label>
                    <Input required type="tel" placeholder="+91 98765 43210" className="bg-background border-border focus-visible:ring-primary h-12" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input required type="email" placeholder="john@example.com" className="bg-background border-border focus-visible:ring-primary h-12" />
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Service Required</label>
                    <Select required>
                      <SelectTrigger className="bg-background border-border focus:ring-primary h-12">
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
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Budget Range</label>
                    <Select>
                      <SelectTrigger className="bg-background border-border focus:ring-primary h-12">
                        <SelectValue placeholder="Select Range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-50l">Under ₹50 Lakhs</SelectItem>
                        <SelectItem value="50l-1cr">₹50 Lakhs - ₹1 Cr</SelectItem>
                        <SelectItem value="1cr-5cr">₹1 Cr - ₹5 Cr</SelectItem>
                        <SelectItem value="above-5cr">Above ₹5 Cr</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Project Details</label>
                  <Textarea required placeholder="Tell us about your requirements..." className="bg-background border-border focus-visible:ring-primary min-h-[120px] resize-none" />
                </div>

                <Button disabled={isSubmitting} type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-lg font-bold">
                  {isSubmitting ? "Sending..." : "Submit Inquiry"} <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </motion.div>

            {/* Contact Info & Map */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col gap-8"
            >
              <div>
                <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Office Address</h4>
                      <p className="text-muted-foreground leading-relaxed">
                        Opp. Ambika Mangal Karyalay,<br />
                        Mor Chowk Main Road, Ambika Nagar,<br />
                        Nanded, Maharashtra 431603, India
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Phone</h4>
                      <p className="text-muted-foreground mb-1">Mobile: <a href="tel:+919860102144" className="text-primary hover:underline">+91 9860102144</a></p>
                      <p className="text-muted-foreground">WhatsApp: <a href="https://wa.me/919860102144" target="_blank" rel="noopener noreferrer" className="text-[#25D366] hover:underline">+91 9860102144</a></p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Email</h4>
                      <p className="text-muted-foreground"><a href="mailto:info@manthaninfracare.com" className="hover:text-primary transition-colors">info@manthaninfracare.com</a></p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Business Hours</h4>
                      <p className="text-muted-foreground">Monday - Saturday: 9:00 AM - 7:00 PM<br />Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full h-80 rounded-2xl overflow-hidden border border-border relative mt-auto">
                <iframe 
                  src="https://maps.google.com/maps?q=Mor+Chowk,+Ambika+Nagar,+Nanded,+Maharashtra&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(80%) grayscale(120%)" }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Manthan Infracare Location"
                ></iframe>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
