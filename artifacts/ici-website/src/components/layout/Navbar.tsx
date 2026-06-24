import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import logoPath from "@assets/ICI_Logo_-_Jun_2026_1781230461177.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [location] = useLocation();
  const aboutTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/resources", label: "Resources" },
    { href: "/contact", label: "Contact" },
  ];

  const openAbout = () => {
    if (aboutTimeout.current) clearTimeout(aboutTimeout.current);
    setAboutOpen(true);
  };

  const closeAbout = () => {
    aboutTimeout.current = setTimeout(() => setAboutOpen(false), 120);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-[#C5CCE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center" data-testid="link-home-logo">
              <img src={logoPath} alt="ICI Logo" className="h-14 w-auto object-contain" />
            </Link>
          </div>
          
          <div className="hidden md:flex md:items-center md:space-x-8">
            {links.map((link) =>
              link.label === "About" ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={openAbout}
                  onMouseLeave={closeAbout}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                      location === link.href || location === "/faq"
                        ? "text-[#043F8C] border-b-2 border-[#A60F2B] pb-0.5"
                        : "text-[#043F8C] hover:text-[#A60F2B]"
                    }`}
                    data-testid="link-nav-about"
                  >
                    About
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${aboutOpen ? "rotate-180" : ""}`} />
                  </Link>

                  {aboutOpen && (
                    <div className="absolute top-full left-0 mt-1 w-36 bg-white border border-[#C5CCE0] shadow-md">
                      <Link
                        href="/faq"
                        className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                          location === "/faq"
                            ? "text-[#A60F2B] bg-[#EEF2FA]"
                            : "text-[#043F8C] hover:text-[#A60F2B] hover:bg-[#EEF2FA]"
                        }`}
                        onClick={() => setAboutOpen(false)}
                        data-testid="link-nav-faq"
                      >
                        FAQ
                      </Link>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    location === link.href
                      ? "text-[#043F8C] border-b-2 border-[#A60F2B] pb-0.5"
                      : "text-[#043F8C] hover:text-[#A60F2B]"
                  }`}
                  data-testid={`link-nav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              )
            )}
            <Button asChild className="bg-[#A60F2B] hover:bg-[#8B0C23] text-white rounded-none">
              <a href="https://calendly.com/ici-consulting/ici-business-meeting" target="_blank" rel="noopener noreferrer" data-testid="link-nav-cta">Schedule Consultation</a>
            </Button>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#043F8C] hover:text-[#A60F2B]"
              data-testid="button-mobile-menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-[#C5CCE0]">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-3 py-2 text-base font-medium ${
                  location === link.href
                    ? "text-[#043F8C] border-l-2 border-[#A60F2B] pl-2"
                    : "text-[#043F8C] hover:text-[#A60F2B]"
                }`}
                onClick={() => setIsOpen(false)}
                data-testid={`link-mobile-nav-${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/faq"
              className={`block px-3 py-2 pl-6 text-sm font-medium ${
                location === "/faq"
                  ? "text-[#A60F2B] border-l-2 border-[#A60F2B]"
                  : "text-[#4A6090] hover:text-[#A60F2B]"
              }`}
              onClick={() => setIsOpen(false)}
              data-testid="link-mobile-nav-faq"
            >
              ↳ FAQ
            </Link>
            <div className="px-3 py-2">
              <Button asChild className="w-full bg-[#A60F2B] hover:bg-[#8B0C23] text-white rounded-none">
                <a href="https://calendly.com/ici-consulting/ici-business-meeting" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)} data-testid="link-mobile-nav-cta">
                  Schedule Consultation
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
