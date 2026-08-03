import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen]       = useState(false);
  const [scrolled, setScrolled]   = useState(false);
  const [active, setActive]       = useState("Home");

  const navItems = [
    { href: "#Home",          label: "Home" },
    { href: "#About",         label: "About" },
    { href: "#Projects",      label: "Projects" },
    { href: "#Certifications",label: "Certifications" },
    { href: "#Awards", label: "Honours" },
    { href: "#Contact",       label: "Contact" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const pos = window.scrollY + 200;
      for (const item of navItems) {
        const el = document.querySelector(item.href);
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActive(item.label);
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
  }, [isOpen]);

  const scrollTo = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${
      isOpen ? "bg-[#0f0008]"
             : scrolled ? "bg-[#0f0008]/70 backdrop-blur-xl border-b border-pink-900/20"
             : "bg-transparent"
    }`}>
      <div className="mx-auto px-[5%] lg:px-[10%]">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#Home" onClick={e => scrollTo(e, "#Home")}
             className="font-display text-xl font-bold"
             style={{ background:"linear-gradient(135deg,#f9a8d4,#ec4899)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
            Haz.
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <a key={item.label}
                 href={item.href}
                 onClick={e => scrollTo(e, item.href)}
                 className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                   active === item.label
                     ? "text-pink-300 bg-pink-500/10 border border-pink-500/20"
                     : "text-gray-400 hover:text-pink-300 hover:bg-pink-500/5"
                 }`}>
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setIsOpen(!isOpen)}
                  className="md:hidden p-2 rounded-lg border border-pink-500/20 text-pink-300">
            {isOpen ? <X size={20}/> : <Menu size={20}/>}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0f0008] border-t border-pink-900/20 px-[5%] py-4 space-y-1">
          {navItems.map(item => (
            <a key={item.label}
               href={item.href}
               onClick={e => scrollTo(e, item.href)}
               className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                 active === item.label
                   ? "text-pink-300 bg-pink-500/10"
                   : "text-gray-400 hover:text-pink-300"
               }`}>
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
