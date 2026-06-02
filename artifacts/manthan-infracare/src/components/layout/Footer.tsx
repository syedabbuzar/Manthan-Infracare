import { Link } from "wouter";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background border-t border-primary/20 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 inline-block">
              <img src="/manthan-logo.png" alt="Manthan Logo" className="h-16 w-16 object-contain" />
              <div className="leading-tight">
                <div className="text-secondary font-bold text-xl tracking-wide uppercase">MANTHAN</div>
                <div className="text-primary text-xs tracking-widest font-semibold uppercase">INFRACARE</div>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm mt-4 max-w-xs">
              A premier infrastructure and construction company in Nanded, Maharashtra, dedicated to building tomorrow's infrastructure today.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-white/5 transition-all border border-border hover:border-primary/50">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-white/5 transition-all border border-border hover:border-primary/50">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-white/5 transition-all border border-border hover:border-primary/50">
                <FaLinkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-white/5 transition-all border border-border hover:border-primary/50">
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-serif font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-4 h-px bg-primary inline-block"></span>
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/projects" className="hover:text-primary transition-colors">Our Portfolio</Link></li>
              <li><Link href="/why-choose-us" className="hover:text-primary transition-colors">Why Choose Us</Link></li>
              <li><Link href="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-white font-serif font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-4 h-px bg-primary inline-block"></span>
              Our Services
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/services" className="hover:text-primary transition-colors">Building Construction</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Residential Projects</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Commercial Projects</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Industrial Infrastructure</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Turnkey Solutions</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-white font-serif font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-4 h-px bg-primary inline-block"></span>
              Contact Info
            </h3>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <MapPin className="text-primary shrink-0" size={18} />
                <span>Opp. Ambika Mangal Karyalay, Mor Chowk Main Road, Ambika Nagar, Nanded, Maharashtra 431603, India</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="text-primary shrink-0" size={18} />
                <a href="tel:+919860102144" className="hover:text-primary transition-colors">+91 9860102144</a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="text-primary shrink-0" size={18} />
                <a href="mailto:info@manthaninfracare.com" className="hover:text-primary transition-colors">info@manthaninfracare.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2024 Manthan Infracare (OPC) Pvt. Ltd. All Rights Reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
