import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Why Us", href: "/why-choose-us" },
  { name: "Contact", href: "/contact" },
  { name: "Careers", href: "/careers" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-black/80 backdrop-blur-xl border-b border-primary/20 py-2 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "bg-transparent py-3 md:py-4"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2.5 group shrink-0">
              <img
                src="/manthan-logo.png"
                alt="Manthan Infracare Logo"
                className="h-10 w-10 md:h-12 md:w-12 object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div className="leading-tight hidden sm:block">
                <div className="text-secondary font-bold text-base md:text-lg tracking-wider uppercase leading-none">
                  MANTHAN INFRACARE
                </div>
                <div className="text-primary text-[9px] md:text-[10px] tracking-[0.2em] font-semibold uppercase mt-0.5">
                  You Dream It We Build It
                </div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-all duration-200 relative group ${
                    location === link.href
                      ? "text-primary"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-px bg-primary transition-all duration-300 ${location === link.href ? "w-full" : "w-0 group-hover:w-full"}`} />
                </Link>
              ))}
              <Link href="/contact">
                <Button
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-[0_0_15px_rgba(212,168,64,0.25)] hover:shadow-[0_0_25px_rgba(212,168,64,0.4)] transition-all"
                >
                  Get Quote
                </Button>
              </Link>
            </nav>

            <div className="flex items-center gap-3 lg:hidden">
              <Link href="/contact" className="hidden sm:block">
                <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs px-4">
                  Get Quote
                </Button>
              </Link>
              <button
                data-testid="button-mobile-menu"
                className="text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-[#0d0d0d] border-l border-primary/20 shadow-2xl lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-border">
                <img src="/manthan-logo.png" alt="Logo" className="h-10 w-10 object-contain" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white/70 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        location === link.href
                          ? "bg-primary/15 text-primary border border-primary/30"
                          : "text-white/70 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {link.name}
                      <ChevronRight size={16} className="opacity-50" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="p-5 border-t border-border space-y-3">
                <Link href="/contact" className="block">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-[0_0_20px_rgba(212,168,64,0.3)]">
                    Get Free Consultation
                  </Button>
                </Link>
                <a href="tel:+919860102144" className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors py-2">
                  +91 9860102144
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
