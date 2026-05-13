

const FOOTER_LINKS = {
  Company: ["About", "Careers", "Contact"],
  Legal: ["Privacy Policy", "Terms of Service"],
};

import logo from "../assets/Prodsoft.svg";
import { useNavigate } from "react-router-dom";

const sectionMap = {
  "SaaS Development": "services",
  "API Engineering": "services",
  "Analytics": "services",
  "AI Integration": "services",
  "DevOps": "services",
  "UX Design": "services",
  "Careers": "/careers",
  "Contact": "contact",
};

export default function Footer() {
  const navigate = useNavigate();

  const handleNavigation = (target) => {
    if (target.startsWith("/")) {
      navigate(target);
    } else {
      const el = document.getElementById(target);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-background border-t-3 border-primary">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid gap-8 md:gap-12 mb-8 grid-cols-2 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src={logo} alt="ProdSoft" className="h-28 w-auto" />
            </div>
            <p className="text-white/50 text-xs leading-5 max-w-xs">
              Enterprise software solutions for modern business.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white text-xs font-bold mb-3 tracking-wide uppercase">{category}</h4>
              <ul className="flex flex-col gap-2">
                {links.map((link) => {
                  const target = sectionMap[link];
                  return (
                    <li key={link}>
                      {target ? (
                        <button
                          onClick={() => handleNavigation(target)}
                          className="bg-none border-none p-0 cursor-pointer text-white/50 text-xs hover:text-primary transition"
                          style={{ background: "none", border: "none" }}
                        >
                          {link}
                        </button>
                      ) : (
                        <a
                          href="#"
                          className="text-white/50 text-xs hover:text-primary transition"
                        >
                          {link}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-primary pt-6 flex flex-col sm:flex-row sm:justify-between items-center gap-3">
          <span className="text-white/40 text-xs">
            © 2026 ProdSoft. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}