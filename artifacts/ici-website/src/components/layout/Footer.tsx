import { Link } from "wouter";
import { Phone, MapPin, Linkedin } from "lucide-react";
import logoPath from "@assets/ICI_Logo_-_Jun_2026_1781230461177.png";

export function Footer() {
  return (
    <footer className="bg-[#1a1a1e] text-white border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">

          {/* Brand + social */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <Link href="/" className="inline-block" data-testid="link-footer-logo">
              <img src={logoPath} alt="ICI Logo" className="h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity" />
            </Link>
            <p className="text-sm text-white/80 leading-relaxed max-w-xs">
              Strategic architecture for institutional conflict management systems.
            </p>
            {/* IOA Certification */}
            <a
              href="https://ioa.memberclicks.net/certification-for-individuals"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-[#C5CCE0]/70 hover:text-[#C5CCE0] transition-colors group"
              data-testid="link-footer-ioa"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#A60F2B] flex-shrink-0" />
              IOA Certified Organizational Ombuds
            </a>
            {/* Social icons */}
            <div className="flex items-center gap-4">
              <a href="https://www.linkedin.com/in/markhpatterson/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/70 hover:text-white transition-colors" data-testid="link-footer-linkedin">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/50 mb-5">Navigate</h4>
            <div className="flex flex-col space-y-3">
              <Link href="/" className="text-sm text-white/80 hover:text-white transition-colors" data-testid="link-footer-home">Home</Link>
              <Link href="/about" className="text-sm text-white/80 hover:text-white transition-colors" data-testid="link-footer-about">About</Link>
              <Link href="/services" className="text-sm text-white/80 hover:text-white transition-colors" data-testid="link-footer-services">Services</Link>
              <Link href="/resources" className="text-sm text-white/80 hover:text-white transition-colors" data-testid="link-footer-resources">Resources</Link>
              <Link href="/contact" className="text-sm text-white/80 hover:text-white transition-colors" data-testid="link-footer-contact">Contact</Link>
              <Link href="/faq" className="text-sm text-white/80 hover:text-white transition-colors" data-testid="link-footer-faq">FAQ</Link>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/50 mb-5">Contact</h4>
            <div className="flex flex-col space-y-4">
              <a href="tel:+16827772583" className="flex items-start gap-3 text-sm text-white/80 hover:text-white transition-colors group" data-testid="link-footer-phone">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 text-white/50 group-hover:text-white/80 transition-colors" />
                682-777-2583
              </a>
              <div className="flex items-start gap-3 text-sm text-white/80" data-testid="text-footer-address">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-white/50" />
                <span>3660 E. Colorado Blvd. #1252<br />Pasadena, CA 91107</span>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/50 mb-5">Disclaimer</h4>
            <p className="text-xs leading-relaxed text-[#ffffffcc]" data-testid="text-footer-disclaimer">
              ICI is an independent advisory practice. We do not render formal legal advice or statutory administrative notice. Downloading templates or sending inquiries does not initiate an ombuds engagement or establish a privileged consultant-client relationship.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/60" data-testid="text-footer-copyright">
            © 2026 Institutional Conflict Intelligence. All rights reserved.
          </p>
          <p className="text-xs text-white/50">
            Pasadena, CA
          </p>
        </div>
      </div>
    </footer>
  );
}
