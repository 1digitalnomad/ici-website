import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar, Linkedin, ExternalLink } from "lucide-react";
import heroPhoto from "@assets/charles-forerunner-3fPXt37X6UQ-unsplash_1781673269758.jpg";

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } }
};

const CHANNELS = [
  {
    icon: Calendar,
    label: "Schedule a Consultation",
    description:
      "Book a focused, confidential discovery call directly with ICI's principal advisor. Select a time that works for your schedule — no intermediaries.",
    cta: "Open Calendly",
    href: "https://calendly.com/YOUR_CALENDLY_LINK", // TODO: replace with real Calendly URL
    accent: "#043F8C",
    accentHover: "#033478",
  },
  {
    icon: Linkedin,
    label: "Connect on LinkedIn",
    description:
      "View Mark Patterson's professional profile and send a direct message through LinkedIn. Preferred for initial professional introductions.",
    cta: "View LinkedIn Profile",
    href: "https://www.linkedin.com/in/YOUR_LINKEDIN_HANDLE", // TODO: replace with real LinkedIn URL
    accent: "#0A66C2",
    accentHover: "#084F99",
  },
];

export default function Contact() {
  return (
    <Layout>
      <Helmet>
        <title>Contact ICI | Strategic Consultation & Procurement Intake</title>
        <meta name="description" content="Schedule a confidential consultation or connect with ICI's principal advisor on LinkedIn. Institutional Conflict Intelligence — ombuds and conflict advisory services." />
        <meta property="og:title" content="Contact ICI | Strategic Consultation & Procurement Intake" />
        <meta property="og:description" content="Schedule a confidential consultation or connect with ICI's principal advisor on LinkedIn." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ici.com/contact" />
      </Helmet>

      {/* Header */}
      <section
        className="relative text-white pt-24 pb-16 border-b-[6px] border-[#A60F2B] overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0B52A8 0%, #043F8C 45%, #021D42 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <img src={heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.30]" />
          <div className="absolute inset-0 bg-[#021D42]/40" />
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="cg1" cx="78%" cy="18%" r="38%">
                <stop offset="0%" stopColor="#C5CCE0" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#C5CCE0" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="cg2" cx="12%" cy="85%" r="32%">
                <stop offset="0%" stopColor="#4A6090" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#4A6090" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#cg1)" />
            <rect width="100%" height="100%" fill="url(#cg2)" />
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
          <motion.div initial="hidden" animate="visible" variants={FADE_UP} className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight mb-6">Get in Touch</h1>
            <p className="text-xl text-[#C5CCE0] font-light">
              Initiate a confidential discussion regarding institutional systems design. Choose the channel that works best for you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Channel Cards */}
      <section className="py-24 bg-[#EEF2FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={STAGGER}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {CHANNELS.map(({ icon: Icon, label, description, cta, href, accent, accentHover }) => (
              <motion.div
                key={label}
                variants={FADE_UP}
                className="bg-white border border-[#C5CCE0] shadow-sm flex flex-col"
              >
                {/* Accent top bar */}
                <div className="h-1 w-full" style={{ background: accent }} />

                <div className="p-8 md:p-10 flex flex-col flex-1 gap-6">
                  {/* Icon + label */}
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 flex items-center justify-center shrink-0"
                      style={{ background: `${accent}15` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: accent }} />
                    </div>
                    <h2 className="text-lg font-serif font-bold text-[#1A1A1E]">{label}</h2>
                  </div>

                  {/* Description */}
                  <p className="text-[#4A6090] leading-relaxed text-sm flex-1">{description}</p>

                  {/* CTA button */}
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    <Button
                      className="w-full h-12 rounded-none text-white flex items-center gap-2 group"
                      style={{ background: accent }}
                      onMouseEnter={e => (e.currentTarget.style.background = accentHover)}
                      onMouseLeave={e => (e.currentTarget.style.background = accent)}
                    >
                      {cta}
                      <ExternalLink className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
                    </Button>
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Disclaimer */}
          <motion.p
            initial="hidden"
            animate="visible"
            variants={FADE_UP}
            className="mt-12 text-xs text-[#6B717A] text-center leading-relaxed max-w-2xl mx-auto"
          >
            <strong className="text-[#A60F2B]">Notice:</strong> These channels are commercial procurement pathways. Do not submit personally identifiable employee names, active legal claims, open grievance details, or emergency safety information through any channel listed here.
          </motion.p>
        </div>
      </section>
    </Layout>
  );
}
