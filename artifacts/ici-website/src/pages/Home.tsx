import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  return (
    <Layout>
      <Helmet>
        <title>Institutional Conflict Intelligence | Ombuds Program Design & Conflict Advisory</title>
        <meta name="description" content="ICI designs, launches, and improves ombuds programs and informal conflict management systems for universities, agencies, and mission-driven organizations." />
        <meta property="og:title" content="Institutional Conflict Intelligence | Ombuds Program Design & Conflict Advisory" />
        <meta property="og:description" content="ICI designs, launches, and improves ombuds programs and informal conflict management systems for universities, agencies, and mission-driven organizations." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ici.com/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Institutional Conflict Intelligence",
            "description": "Ombuds Program Design & Conflict Advisory",
            "url": "https://ici.com"
          })}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-[#043F8C] text-white pt-32 pb-24 overflow-hidden border-b-[6px] border-[#A60F2B]">
        {/* Geometric brand pattern — no stock photography */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="opacity-[0.04]">
            <defs>
              <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#C5CCE0" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] border border-[#A60F2B]/20 rounded-full translate-x-1/3 translate-y-1/3" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] border border-[#A60F2B]/15 rounded-full translate-x-1/3 translate-y-1/3" />
          <div className="absolute top-1/2 left-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-[#4A6090]/20 to-transparent -translate-x-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={STAGGER}
            className="max-w-4xl"
          >
            <motion.h1 variants={FADE_UP} className="text-5xl md:text-7xl font-serif font-bold leading-tight tracking-tight mb-6">
              We turn organizational friction into usable institutional insight.
            </motion.h1>
            <motion.p variants={FADE_UP} className="text-xl md:text-2xl text-[#C5CCE0] font-light mb-8 max-w-3xl">
              Systems Architecture, Ombuds Program Design, and Strategic Organizational Health Advisory.
            </motion.p>
            <motion.p variants={FADE_UP} className="text-base md:text-lg text-white/60 max-w-2xl mb-12">
              We help complex institutions build, evaluate, and modernize informal conflict management systems. Our frameworks identify strategic opportunities for organizational health improvement and mitigate knee-jerk, ratcheted formal conflict escalation.
            </motion.p>
            <motion.div variants={FADE_UP} className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-[#A60F2B] hover:bg-[#8B0C23] text-white rounded-none h-14 px-8 text-base">
                <Link href="/services" data-testid="link-hero-services">Explore Service Offerings</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-[#C5CCE0] text-[#C5CCE0] hover:bg-white/5 hover:text-white rounded-none h-14 px-8 text-base">
                <Link href="/resources" data-testid="link-hero-resources">Access Sample Toolkits</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Narrative Callout */}
      <section className="py-24 bg-[#EEF2FA] border-b border-[#C5CCE0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={FADE_UP}
            className="pl-8 border-l-4 border-[#A60F2B]"
          >
            <p className="text-lg md:text-xl font-serif text-[#043F8C] leading-relaxed mb-6">
              Institutional Conflict Intelligence turns organizational conflict into usable institutional insight. ICI designs, launches, and improves ombuds programs and informal conflict management systems for universities, agencies, mission-driven organizations, event hosts, and advisory partners.
            </p>
            <p className="text-lg md:text-xl font-serif text-[#043F8C] leading-relaxed">
              We help clients build confidential, accessible, and standards-aligned conflict support structures—complete with practical intake systems, trust-building engagement pathways, ethical data-informed reporting, and leadership-facing pattern and trend analysis. Our goal is not simply to resolve individual disputes, but to help institutions detect friction earlier, respond more credibly, and strengthen trust before conflict becomes crisis.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sector Hub */}
      <section className="py-24 bg-white border-b border-[#C5CCE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={FADE_UP}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-[#043F8C] mb-4">Sectors We Advise</h2>
            <div className="w-16 h-1 bg-[#A60F2B]"></div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={STAGGER}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { title: "Colleges & Universities", desc: "Faculty governance friction, decentralized authority alignment, and formal grievance mitigation." },
              { title: "Government Agencies", desc: "Trust-sensitive informal structures mapped to complex administrative constraints." },
              { title: "Mission-Driven & NGOs", desc: "Preserving stakeholder alignment and implementing low-overhead conflict resources." },
              { title: "High-Stakes Event Hosts", desc: "Rapid-deployment, temporary conflict architecture for discrete time windows." },
              { title: "Advisory & Search Partners", desc: "Niche technical consulting to enhance executive placements and legal risk strategies." }
            ].map((sector, i) => (
              <motion.div key={i} variants={FADE_UP} className="bg-[#EEF2FA] p-8 border-t-4 border-[#A60F2B] hover:-translate-y-1 transition-transform duration-300">
                <h3 className="text-xl font-serif text-[#043F8C] mb-3">{sector.title}</h3>
                <p className="text-[#4A6090] leading-relaxed">{sector.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Signature Methodology */}
      <section className="py-24 bg-[#EEF2FA] border-t border-[#C5CCE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={FADE_UP}
            className="mb-16 text-center"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-[#043F8C] mb-4">Signature Methodology</h2>
            <div className="w-16 h-[3px] bg-[#A60F2B] mx-auto"></div>
          </motion.div>

          {/* Desktop flow — cards + chevron connectors */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={STAGGER}
            className="hidden md:flex items-stretch gap-0"
          >
            {[
              { phase: "01", title: "Governance Foundation", desc: "Custom charter blueprints, operational terms of use, and non-notice rules." },
              { phase: "02", title: "Experiential Calibration", desc: "Running live, temporary visitor coaching pilots to test categories and build trust." },
              { phase: "03", title: "Low-Footprint Tracking", desc: "Implementing zero-trace categorical mapping to insulate the organization from discovery." },
              { phase: "04", title: "Strategic Health Reporting", desc: "Transforming informal inputs into macro pattern updates for leadership." }
            ].map((step, i, arr) => (
              <div key={i} className="flex items-stretch flex-1 min-w-0">
                {/* Card */}
                <motion.div
                  variants={FADE_UP}
                  whileHover={{ y: -6, boxShadow: "0 16px 40px rgba(0,0,0,0.12)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="flex-1 bg-white shadow-md border-t-4 border-[#043F8C] hover:border-[#A60F2B] px-6 pt-6 pb-8 flex flex-col min-w-0 cursor-default"
                >
                  <span className="font-mono text-5xl font-bold text-[#A60F2B]/20 select-none leading-none block mb-5">
                    {step.phase}
                  </span>
                  <h3 className="text-sm font-semibold text-[#043F8C] mb-3 tracking-widest uppercase">{step.title}</h3>
                  <p className="text-sm text-[#4A6090] leading-relaxed">{step.desc}</p>
                </motion.div>

                {/* Chevron connector — rendered between cards only */}
                {i < arr.length - 1 && (
                  <div className="flex-shrink-0 flex items-center" style={{ width: 28 }}>
                    <svg viewBox="0 0 28 80" width="28" height="80" preserveAspectRatio="none">
                      <polygon points="0,0 20,40 0,80 28,80 28,0" fill="white" />
                      <polygon points="0,0 20,40 0,80" fill="#A60F2B" />
                      <polygon points="2,0 22,40 2,80 28,80 28,0" fill="white" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </motion.div>

          {/* Mobile flow — vertical with down-arrows */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={STAGGER}
            className="flex md:hidden flex-col gap-0"
          >
            {[
              { phase: "01", title: "Governance Foundation", desc: "Custom charter blueprints, operational terms of use, and non-notice rules." },
              { phase: "02", title: "Experiential Calibration", desc: "Running live, temporary visitor coaching pilots to test categories and build trust." },
              { phase: "03", title: "Low-Footprint Tracking", desc: "Implementing zero-trace categorical mapping to insulate the organization from discovery." },
              { phase: "04", title: "Strategic Health Reporting", desc: "Transforming informal inputs into macro pattern updates for leadership." }
            ].map((step, i, arr) => (
              <div key={i}>
                <motion.div
                  variants={FADE_UP}
                  whileHover={{ x: 4, boxShadow: "0 8px 24px rgba(0,0,0,0.10)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="bg-white shadow-md border-l-4 border-[#043F8C] hover:border-[#A60F2B] px-6 pt-5 pb-6 cursor-default"
                >
                  <span className="font-mono text-4xl font-bold text-[#A60F2B]/20 select-none leading-none block mb-4">
                    {step.phase}
                  </span>
                  <h3 className="text-sm font-semibold text-[#043F8C] mb-2 tracking-widest uppercase">{step.title}</h3>
                  <p className="text-sm text-[#4A6090] leading-relaxed">{step.desc}</p>
                </motion.div>
                {i < arr.length - 1 && (
                  <div className="flex justify-center py-0">
                    <svg viewBox="0 0 80 28" width="80" height="28" preserveAspectRatio="none">
                      <polygon points="0,0 80,0 80,2 40,22 0,2" fill="#A60F2B" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
