import { Link } from "wouter";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-primary/15 pt-12 sm:pt-16 pb-6 sm:pb-8">
      <div className="container mx-auto px-4 md:px-6">

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">

          {/* Brand */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <img src="/manthan-logo.png" alt="Manthan Logo" className="h-12 w-12 sm:h-14 sm:w-14 object-contain" />
              <div className="leading-tight">
                <div className="text-secondary font-bold text-base sm:text-lg tracking-wide uppercase">MANTHAN</div>
                <div className="text-primary text-[10px] sm:text-xs tracking-widest font-semibold uppercase">INFRACARE</div>
              </div>
            </Link>
            <p className="text-muted-foreground text-xs sm:text-sm mt-3 max-w-xs leading-relaxed">
              A premier infrastructure and construction company in Nanded, Maharashtra, dedicated to building tomorrow's infrastructure today.
            </p>
            <div className="flex gap-3 pt-1">
              {[
                { icon: FaFacebook, label: "Facebook" },
                { icon: FaInstagram, label: "Instagram" },
                { icon: FaLinkedin, label: "LinkedIn" },
                { icon: FaYoutube, label: "YouTube" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-card flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all border border-border hover:border-primary/40"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm sm:text-base mb-4 sm:mb-5 flex items-center gap-2">
              <span className="w-3 h-px bg-primary inline-block" />
              Quick Links
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-muted-foreground">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Services", href: "/services" },
                { label: "Portfolio", href: "/projects" },
                { label: "Why Choose Us", href: "/why-choose-us" },
                { label: "Careers", href: "/careers" },
                { label: "Contact", href: "/contact" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="hover:text-primary transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm sm:text-base mb-4 sm:mb-5 flex items-center gap-2">
              <span className="w-3 h-px bg-primary inline-block" />
              Our Services
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-muted-foreground">
              {[
                "Building Construction",
                "Residential Projects",
                "Commercial Projects",
                "Industrial Infrastructure",
                "Renovation & Remodeling",
                "Turnkey Solutions",
              ].map((service) => (
                <li key={service}>
                  <Link href="/services" className="hover:text-primary transition-colors">{service}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-white font-semibold text-sm sm:text-base mb-4 sm:mb-5 flex items-center gap-2">
              <span className="w-3 h-px bg-primary inline-block" />
              Contact Info
            </h3>
            <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-muted-foreground">
              <li className="flex gap-2.5">
                <MapPin className="text-primary shrink-0 mt-0.5" size={14} />
                <span className="leading-relaxed">Opp. Ambika Mangal Karyalay, Mor Chowk Main Road, Ambika Nagar, Nanded 431603, Maharashtra</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Phone className="text-primary shrink-0" size={14} />
                <a href="tel:+919860102144" className="hover:text-primary transition-colors">+91 9860102144</a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Mail className="text-primary shrink-0" size={14} />
                <a href="mailto:info@manthaninfracare.com" className="hover:text-primary transition-colors break-all">info@manthaninfracare.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-5 sm:pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] sm:text-xs text-muted-foreground">
          <p>© 2024 Manthan Infracare (OPC) Pvt. Ltd. All Rights Reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
