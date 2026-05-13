import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import clsx from "clsx";
import logo from "../assets/Prodsoft.svg";


const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "pricing", label: "Why Choose Us" },
  { id: "careers", label: "Careers", route: "/careers" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => item.id);
    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px -40% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id, route = null) => {
    if (route) {
      navigate(route);
      setMobileMenuOpen(false);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={clsx(
        'fixed w-full z-40 transition-all duration-300  bg-background ',
        scrolled
          ? 'py-3 bg-background backdrop-blur-md shadow-xs border-b-3 border-primary'
          : 'py-5 '
      )}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 gap-6 ">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 font-extrabold text-lg text-white hover:opacity-80 transition flex-shrink-0"
          >
            <img src={logo} alt="ProdSoft" className="h-25 w-auto" />
          </button>

          {/* Desktop Nav */}
          <nav className="flex-1 justify-center gap-1 hidden md:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id, item.route)}
                className={`
                  px-4 py-1.5 rounded-md transition
                  ${activeSection === item.id
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-white/70 hover:text-white hover:bg-white/10 font-medium"}
                `}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              className="btn-orange"
              onClick={() => scrollToSection("contact")}
            >
              Contact Us
            </button>
            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 rounded-lg border bg-white/10 border-white/10 text-white flex items-center"
              onClick={() => setMobileMenuOpen((o) => !o)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileMenuOpen
                  ? (
                    <>
                      <path d="M18 6L6 18" />
                      <path d="M6 6l12 12" />
                    </>
                  ) : (
                    <>
                      <path d="M4 6h16" />
                      <path d="M4 12h16" />
                      <path d="M4 18h16" />
                    </>
                  )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 pb-6 pt-2 md:hidden">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id, item.route)}
                className={`block w-full text-left py-2 px-2 text-base rounded transition
                  ${activeSection === item.id
                    ? "text-primary bg-primary/10 font-semibold"
                    : "text-white/70 hover:text-white hover:bg-white/10 font-medium"}
                `}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-4 flex gap-2">
              <button className="btn-orange flex-1" onClick={() => scrollToSection('contact')}>Get Started</button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}