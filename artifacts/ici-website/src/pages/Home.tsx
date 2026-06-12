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
            <motion.h1 variants={FADE_UP} className="text-5xl md:text-7xl font-serif leading-tight tracking-tight mb-6">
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
            <h2 className="text-3xl md:text-4xl font-serif text-[#043F8C] mb-4">Sectors We Advise</h2>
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
      <section className="py-24 bg-[#043F8C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={FADE_UP}
            className="mb-20 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Signature Methodology</h2>
            <div className="w-16 h-1 bg-[#A60F2B] mx-auto"></div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={STAGGER}
            className="grid grid-cols-1 md:grid-cols-4 gap-8 relative"
          >
            <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-[#4A6090]/30 z-0"></div>
            {[
              { phase: "Phase 1", title: "Governance Foundation", desc: "Custom charter blueprints, operational terms of use, and non-notice rules." },
              { phase: "Phase 2", title: "Experiential Calibration", desc: "Running live, temporary visitor coaching pilots to test categories and build trust." },
              { phase: "Phase 3", title: "Low-Footprint Tracking", desc: "Implementing zero-trace categorical mapping to insulate the organization from discovery." },
              { phase: "Phase 4", title: "Strategic Health Reporting", desc: "Transforming informal inputs into macro pattern updates for leadership." }
            ].map((step, i) => (
              <motion.div key={i} variants={FADE_UP} className="relative z-10 pt-8 md:pt-0">
                <div className="w-12 h-12 bg-[#043F8C] border-2 border-[#A60F2B] rounded-full flex items-center justify-center text-[#C5CCE0] font-serif text-xl mb-6 mx-auto md:mx-0">
                  {i + 1}
                </div>
                <div className="text-center md:text-left">
                  <span className="text-[#A60F2B] font-bold text-sm tracking-wider uppercase block mb-2">{step.phase}</span>
                  <h3 className="text-lg font-serif text-white mb-3">{step.title}</h3>
                  <p className="text-[#C5CCE0]/80 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
