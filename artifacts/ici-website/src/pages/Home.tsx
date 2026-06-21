import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroVideo from "@assets/ombuds_video_overlay_1781571402883.mp4";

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
      <section
        className="relative text-white pt-32 pb-24 overflow-hidden border-b-[6px] border-[#A60F2B]"
        style={{ background: 'linear-gradient(135deg, #0B52A8 0%, #043F8C 45%, #021D42 100%)' }}
      >
        {/* Glow blobs + radial arc overlay */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {/* Video background — layer 1 */}
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
          {/* Navy dampening overlay — layer 2: mutes video so text stays readable */}
          <div className="absolute inset-0 bg-[#021D42]/60" />
          {/* Glow blobs */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="hg1" cx="78%" cy="18%" r="38%">
                <stop offset="0%" stopColor="#C5CCE0" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#C5CCE0" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="hg2" cx="12%" cy="85%" r="32%">
                <stop offset="0%" stopColor="#4A6090" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#4A6090" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="hg3" cx="50%" cy="55%" r="28%">
                <stop offset="0%" stopColor="#EEF2FA" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#EEF2FA" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#hg1)" />
            <rect width="100%" height="100%" fill="url(#hg2)" />
            <rect width="100%" height="100%" fill="url(#hg3)" />
          </svg>
          {/* Fluid geometric curves — right-side decorative layer */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1440 700"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Widest sweeping ribbon — anchors the composition */}
            <path d="M 1440,0 C 1150,180 1380,420 1080,560 C 780,700 1020,700 900,700" stroke="#EEF2FA" strokeWidth="1.5" opacity="0.07" />
            {/* Primary cluster — 4 tightly-grouped organic curves */}
            <path d="M 1440,60 C 1200,200 1360,400 1120,530 C 880,660 1060,700 960,700" stroke="#C5CCE0" strokeWidth="1.2" opacity="0.09" />
            <path d="M 1440,160 C 1260,270 1360,440 1180,560 C 1000,680 1140,700 1040,700" stroke="#C5CCE0" strokeWidth="1" opacity="0.08" />
            <path d="M 1440,270 C 1310,350 1360,490 1240,590 C 1120,690 1220,700 1130,700" stroke="#C5CCE0" strokeWidth="1" opacity="0.07" />
            <path d="M 1440,380 C 1350,430 1370,540 1290,610 C 1210,680 1290,700 1220,700" stroke="#C5CCE0" strokeWidth="0.8" opacity="0.06" />
            {/* Trailing outer curve — extends further left for depth */}
            <path d="M 1200,0 C 980,140 1140,340 920,480 C 700,620 900,680 780,700" stroke="#C5CCE0" strokeWidth="0.8" opacity="0.05" />
            {/* Faint echo curve — creates layered depth */}
            <path d="M 1320,0 C 1080,160 1260,380 1020,520 C 780,660 980,700 860,700" stroke="#C5CCE0" strokeWidth="0.6" opacity="0.04" />
          </svg>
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

      {/* Credentials Trust Bar */}
      <section className="py-10 bg-white border-b border-[#C5CCE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={STAGGER}
            className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-[#C5CCE0]"
          >
            {[
              { label: "IOA Certified Organizational Ombuds", href: "https://ioa.memberclicks.net/certification-for-individuals" },
              { label: "LL.M. — International Dispute Resolution", href: null },
              { label: "24-Year Air Force Leadership Career", href: null },
              { label: "8+ Years Higher-Education Ombuds Practice", href: null },
            ].map((item, i) => (
              <motion.div key={i} variants={FADE_UP} className="px-8 py-3 text-center">
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#043F8C] hover:text-[#A60F2B] transition-colors underline-offset-2 hover:underline"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span className="text-sm font-semibold text-[#043F8C]">{item.label}</span>
                )}
              </motion.div>
            ))}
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

          {(() => {
            const sectors = [
              { title: "Colleges & Universities", desc: "Faculty governance friction, decentralized authority alignment, and formal grievance mitigation." },
              { title: "Government Agencies", desc: "Trust-sensitive informal structures mapped to complex administrative constraints." },
              { title: "Mission-Driven & NGOs", desc: "Preserving stakeholder alignment and implementing low-overhead conflict resources." },
              { title: "High-Stakes Event Hosts", desc: "Rapid-deployment, temporary conflict architecture for discrete time windows." },
              { title: "Advisory & Search Partners", desc: "Niche technical consulting to enhance executive placements and legal risk strategies." }
            ];
            const Card = ({ sector, i }: { sector: typeof sectors[0]; i: number }) => (
              <motion.div key={i} variants={FADE_UP} className="bg-[#EEF2FA] p-8 border-t-4 border-[#A60F2B] hover:-translate-y-1 transition-transform duration-300">
                <h3 className="text-xl font-serif text-[#043F8C] mb-3">{sector.title}</h3>
                <p className="text-[#4A6090] leading-relaxed">{sector.desc}</p>
              </motion.div>
            );
            return (
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={STAGGER}
                className="space-y-8"
              >
                {/* Top row — 3 cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {sectors.slice(0, 3).map((sector, i) => <Card key={i} sector={sector} i={i} />)}
                </div>
                {/* Bottom row — 2 cards centred */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:w-2/3 mx-auto">
                  {sectors.slice(3).map((sector, i) => <Card key={i + 3} sector={sector} i={i + 3} />)}
                </div>
              </motion.div>
            );
          })()}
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
