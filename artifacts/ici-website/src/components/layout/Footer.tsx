import { Link } from "wouter";
import logoPath from "@assets/ICI_Logo_-_Jun_2026_1781230461177.png";

export function Footer() {
  return (
    <footer className="bg-[#1a1a1e] text-white/70 border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-block mb-6" data-testid="link-footer-logo">
              <img src={logoPath} alt="ICI Logo" className="h-12 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity" />
            </Link>
            <div className="flex flex-col space-y-3">
              <Link href="/" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-home">Home</Link>
              <Link href="/services" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-services">Services</Link>
              <Link href="/resources" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-resources">Resources</Link>
              <Link href="/contact" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-contact">Contact</Link>
            </div>
          </div>
          
          <div className="md:col-span-8">
            <p className="text-sm leading-relaxed text-white/40 max-w-3xl" data-testid="text-footer-disclaimer">
              Institutional Conflict Intelligence (ICI) is an independent strategic systems architecture and organizational advisory practice. ICI evaluates, designs, and optimizes informal dispute frameworks. ICI does not render formal legal advice, representation, or statutory administrative notice. Downloading informational templates or sending procurement inquiries via this platform does not initiate an ombuds visitor engagement or establish a privileged consultant-client relationship.
            </p>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/30" data-testid="text-footer-copyright">
            © 2026 Institutional Conflict Intelligence. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
