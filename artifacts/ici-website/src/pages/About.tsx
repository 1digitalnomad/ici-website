import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import markPhoto from "@assets/Mark_Patterson_1781401700749.png";
import heroPhoto from "@assets/rodeo-project-management-software-ONe-snuCaqQ-unsplash_1781673169746.jpg";

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

const CREDENTIALS = [
  {
    label: "Professional Certification",
    value: "Certified Organizational Ombuds",
    detail: "Awarded by the International Ombuds Association — the field's highest individual practice credential, recognizing demonstrated competency in IOA standards.",
    link: { href: "https://ioa.memberclicks.net/certification-for-individuals", text: "About IOA Certification →" }
  },
  {
    label: "Military Service",
    value: "24-Year Air Force Career",
    detail: "Senior advisor in law, operations, ethics, negotiation, and institutional risk across the U.S. and overseas."
  },
  {
    label: "Advanced Education",
    value: "LL.M. — International Dispute Resolution",
    detail: "Graduate legal study focused on international dispute resolution frameworks and institutional conflict systems."
  },
  {
    label: "Ombuds Practice",
    value: "8+ Years in Higher Education",
    detail: "Built, stabilized, and evaluated ombuds programs; developed charters, intake systems, and trend-reporting structures."
  }
];

export default function About() {
  return (
    <Layout>
      <Helmet>
        <title>About — Institutional Conflict Intelligence</title>
        <meta name="description" content="Mark Patterson is the principal consultant and strategic architect behind ICI, bringing 24 years of Air Force leadership, an LL.M. in International Dispute Resolution, and 8+ years of higher-education ombuds practice." />
      </Helmet>

      {/* Hero */}
      <section
        className="text-white pt-24 pb-16 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0B52A8 0%, #043F8C 45%, #021D42 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {/* Photo background — layer 1 */}
          <img src={heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.30]" />
          {/* Navy dampening overlay — layer 2 */}
          <div className="absolute inset-0 bg-[#021D42]/40" />
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="ag1" cx="78%" cy="18%" r="38%">
                <stop offset="0%" stopColor="#C5CCE0" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#C5CCE0" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="ag2" cx="12%" cy="85%" r="32%">
                <stop offset="0%" stopColor="#4A6090" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#4A6090" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#ag1)" />
            <rect width="100%" height="100%" fill="url(#ag2)" />
          </svg>
          <svg
            className="absolute top-0 right-0 h-full w-auto"
            viewBox="0 0 900 700"
            preserveAspectRatio="xMaxYMin meet"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g stroke="#C5CCE0" strokeWidth="1" fill="none">
              <path d="M 750,0 A 150,150 0 0,1 900,150" opacity="0.18" />
              <path d="M 600,0 A 300,300 0 0,1 900,300" opacity="0.14" />
              <path d="M 450,0 A 450,450 0 0,1 900,450" opacity="0.11" />
              <path d="M 300,0 A 600,600 0 0,1 900,600" opacity="0.08" />
              <path d="M 150,0 A 750,750 0 0,1 900,750" opacity="0.06" />
              <path d="M 0,0 A 900,900 0 0,1 900,900" opacity="0.04" />
            </g>
          </svg>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={FADE_UP}>
            <p className="text-[#C5CCE0] text-sm font-semibold tracking-widest uppercase mb-4">About ICI</p>
            <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight mb-4">The Practitioner<br />Behind the Practice</h1>
            <div className="w-16 h-[3px] bg-[#A60F2B]"></div>
          </motion.div>
        </div>
      </section>

      {/* Bio — photo + text */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

            {/* Photo column */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={FADE_UP}
              className="lg:col-span-4"
            >
              <div className="relative">
                <div className="absolute -top-3 -left-3 w-full h-full border-2 border-[#043F8C]/20"></div>
                <img
                  src={markPhoto}
                  alt="Mark Patterson — Principal Consultant, ICI"
                  className="relative w-full object-cover object-top shadow-lg"
                  style={{ maxHeight: 520 }}
                />
              </div>
              <div className="mt-8 pl-1">
                <h2 className="text-2xl font-serif text-[#043F8C]">Mark Patterson</h2>
                <p className="text-sm text-[#4A6090] tracking-wide mt-1">Principal Consultant &amp; Strategic Architect</p>
                <div className="w-10 h-[2px] bg-[#A60F2B] mt-4"></div>
              </div>
            </motion.div>

            {/* Bio text column */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={STAGGER}
              className="lg:col-span-8"
            >
              <motion.blockquote
                variants={FADE_UP}
                className="border-l-4 border-[#A60F2B] pl-6 mb-10"
              >
                <p className="text-2xl md:text-3xl font-serif italic text-[#043F8C] leading-snug">
                  "We turn organizational friction into insight."
                </p>
              </motion.blockquote>

              <div className="space-y-6 text-[#4A6090] leading-relaxed">
                <motion.p variants={FADE_UP}>
                  Mark helps businesses, government agencies, educational institutions, professional associations, event hosts, and other organizational clients design practical conflict management systems that build trust, reduce escalation, and convert recurring concerns into useful leadership insight.
                </motion.p>
                <motion.p variants={FADE_UP}>
                  He brings a distinctive combination of international leadership experience, legal and ethics judgment, advanced conflict resolution education, and organizational ombuds practice. During a 24-year Air Force career, Mark advised senior leaders in complex, high-pressure environments across the United States and overseas, working at the intersection of law, operations, ethics, negotiation, and institutional risk. He later built on that foundation through an LL.M. in International Dispute Resolution and more than eight years of higher-education ombuds work.
                </motion.p>
                <motion.p variants={FADE_UP}>
                  As an organizational ombuds practitioner, Mark has built, stabilized, and evaluated ombuds programs; advised leaders and employees in complex institutional settings; facilitated difficult conversations; and developed charters, intake systems, confidentiality protocols, and trend-reporting structures that demystify compliance channels, preserve informality, and coach workplace visitors on constructive alternative pathways forward, helping organizations learn from conflict.
                </motion.p>
                <motion.p variants={FADE_UP}>
                  His work is grounded in the professional standards of independence, impartiality, confidentiality, and informality. Through Institutional Conflict Intelligence, Mark helps clients move beyond reactive crisis management toward earlier intervention, fairer pathways, better organizational listening, and stronger institutional resilience.
                </motion.p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credential highlights */}
      <section className="py-20 bg-[#EEF2FA] border-y border-[#C5CCE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={FADE_UP}
            className="mb-14 text-center"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-[#043F8C] mb-4">Credentials &amp; Background</h2>
            <div className="w-16 h-[3px] bg-[#A60F2B] mx-auto"></div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={STAGGER}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {CREDENTIALS.map((cred, i) => (
              <motion.div
                key={i}
                variants={FADE_UP}
                whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(0,0,0,0.09)" }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="bg-white border-t-4 border-[#043F8C] hover:border-[#A60F2B] px-8 py-8 shadow-sm cursor-default flex flex-col"
              >
                <p className="text-xs font-semibold tracking-widest uppercase text-[#A60F2B] mb-3">{cred.label}</p>
                <h3 className="text-xl font-serif text-[#043F8C] mb-4 leading-snug">{cred.value}</h3>
                <p className="text-sm text-[#4A6090] leading-relaxed flex-1">{cred.detail}</p>
                {'link' in cred && cred.link && (
                  <a
                    href={cred.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 text-xs font-semibold text-[#043F8C] hover:text-[#A60F2B] transition-colors underline-offset-2 hover:underline"
                  >
                    {cred.link.text}
                  </a>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={STAGGER}
          >
            <motion.h2 variants={FADE_UP} className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-[#043F8C] mb-6">
              Ready to explore what ICI can do for your organization?
            </motion.h2>
            <motion.p variants={FADE_UP} className="text-[#4A6090] mb-10 leading-relaxed">
              Every engagement begins with a confidential conversation. There's no obligation — just a focused exchange about where your organization is and what better might look like.
            </motion.p>
            <motion.div variants={FADE_UP}>
              <Button asChild size="lg" className="bg-[#A60F2B] hover:bg-[#8B0C23] text-white rounded-none h-14 px-10 text-base">
                <a href="https://calendly.com/ici-consulting/ici-business-meeting" target="_blank" rel="noopener noreferrer">Schedule a Consultation</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
