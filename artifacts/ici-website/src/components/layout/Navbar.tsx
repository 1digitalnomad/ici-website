import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import logoPath from "@assets/ICI_Logo_-_Jun_2026_1781230461177.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/resources", label: "Resources" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-[#C5CCE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center" data-testid="link-home-logo">
              <img src={logoPath} alt="ICI Logo" className="h-10 w-auto object-contain" />
            </Link>
          </div>
          
          <div className="hidden md:flex md:items-center md:space-x-8">
            {links.map((link) => (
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
            ))}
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
