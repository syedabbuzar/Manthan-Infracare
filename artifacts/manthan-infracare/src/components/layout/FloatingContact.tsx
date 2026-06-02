import { FaWhatsapp } from "react-icons/fa";
import { Phone } from "lucide-react";
import { useEffect, useState } from "react";

export function FloatingContact() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex flex-col gap-4 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
      
      {/* Phone */}
      <a 
        href="tel:+919860102144"
        className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center text-white shadow-lg hover:bg-secondary/90 transition-all hover:scale-110"
        aria-label="Call us"
      >
        <Phone size={24} />
      </a>

      {/* WhatsApp */}
      <a 
        href="https://wa.me/919860102144"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-[#20bd5a] transition-all hover:scale-110 relative"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75"></span>
        <FaWhatsapp size={28} className="relative z-10" />
      </a>
      
    </div>
  );
}
