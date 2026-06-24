import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Building2, ScanSearch, UserCheck, BarChart3, GraduationCap, Clock } from "lucide-react";
import heroPhoto from "@assets/linkedin-sales-solutions-nISqmehpBQk-unsplash_1781673169749.jpg";

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

const SERVICES = [
  {
    num: "01",
    icon: Building2,
    title: "Ombuds Program Development",
    content: <>Feasibility assessments, programmatic charter drafting, operational blueprints, and live pilot execution. ICI architects ombuds programs from charter to launch—designing governance structures, drafting terms of reference aligned to IOA Standards of Practice, and executing live visitor coaching pilots that build institutional trust before formal rollout. <strong>Where institutional confidentiality perimeters permit, we execute calibrated demo coaching tracks that let leadership and constituents experience informal options-mapping firsthand during the development window. We specialize in rapid-deployment frameworks for professional associations, large-scale events, and complex multi-partner practices.</strong></>
  },
  {
    num: "02",
    icon: ScanSearch,
    title: "Conflict Systems Assessment",
    content: <>Qualitative diagnostics, trust-gap evaluations, and escalation-avoidance options memos. Through structured confidential inquiry, ICI diagnoses where informal resolution infrastructure is missing, overwhelmed, or misaligned—delivering tactical recommendations that reduce unnecessary escalation to formal grievance channels. <strong>We routinely integrate our qualitative diagnostic methodologies into broader law firm client-defense, restructuring, or professional practice evaluations, delivering insights cleanly insulated within a firm's privilege workflows.</strong></>
  },
  {
    num: "03",
    icon: UserCheck,
    title: "Search & Selection Support",
    content: <>Strategic role mapping, core competency frameworks, and onboarding plans for successor ombuds talent. ICI supports institutional search committees with position architecture, competency alignment, and structured onboarding frameworks that ensure new ombuds practitioners are positioned for credibility and effectiveness from day one.</>
  },
  {
    num: "04",
    icon: BarChart3,
    title: "Leadership Advisory Support",
    content: <>High-level pattern interpretation, climate briefings, and tactical messaging guidance for senior leadership. ICI translates aggregated, de-identified conflict intelligence into organizational health insights—equipping C-suite executives, executive boards, <strong>agency heads, and managing partners</strong> with the pattern analysis needed for proactive decision-making.</>
  },
  {
    num: "05",
    icon: GraduationCap,
    title: "Training & Systemic Dialogue",
    content: <>Conflict competence toolkits, custom scenario-based vignettes, and culture repair blueprints. From facilitated workshops to bespoke simulation scenarios, ICI builds institutional conflict competence at scale—training leadership, staff, and governance bodies to navigate friction earlier, more constructively, and with lasting structural effect.</>
  },
  {
    num: "06",
    icon: Clock,
    title: "Interim & Fractional Support",
    content: <>Part-time ombuds-informed systems coaching, implementation monitoring, and programmatic gap management. For institutions in transition or building toward a permanent ombuds function, ICI provides fractional systems coaching, program monitoring, and gap management to keep informal conflict infrastructure operational and credible. <strong>For complex entities—including faith-based institutions and high-stress professional practices—building toward permanent conflict capacity, our fractional oversight ensures support pathways remain active and credible.</strong></>
  }
];

export default function Services() {
  return (
    <Layout>
      <Helmet>
        <title>Services | ICI — Ombuds Program Development & Conflict Systems</title>
        <meta name="description" content="Explore ICI six core service tracks: Ombuds Program Development, Conflict Systems Assessment, Leadership Advisory, Training, and more." />
        <meta property="og:title" content="Services | ICI — Ombuds Program Development & Conflict Systems" />
        <meta property="og:description" content="Explore ICI six core service tracks: Ombuds Program Development, Conflict Systems Assessment, Leadership Advisory, Training, and more." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ici.com/services" />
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
              <radialGradient id="sg1" cx="78%" cy="18%" r="38%">
                <stop offset="0%" stopColor="#C5CCE0" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#C5CCE0" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="sg2" cx="12%" cy="85%" r="32%">
                <stop offset="0%" stopColor="#4A6090" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#4A6090" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#sg1)" />
            <rect width="100%" height="100%" fill="url(#sg2)" />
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
            <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight mb-6">Service Offerings</h1>
            <p className="text-xl text-[#C5CCE0] font-light">
              Strategic architecture for complex institutional conflict environments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services — alternating cards */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={STAGGER}
            className="space-y-8"
          >
            {SERVICES.map((service, index) => {
              const isNavy = index % 2 === 0;
              const Icon = service.icon;
              return (
                <motion.article
                  key={index}
                  variants={FADE_UP}
                  whileHover={{
                    y: -4,
                    boxShadow: isNavy
                      ? "0 20px 48px rgba(4,63,140,0.22)"
                      : "0 20px 48px rgba(4,63,140,0.10)"
                  }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  className={`group relative overflow-hidden cursor-default ${
                    isNavy ? "bg-[#043F8C]" : "bg-[#EEF2FA]"
                  }`}
                  data-testid={`article-service-${index}`}
                >
                  {/* Top border — flips on hover */}
                  <div className={`absolute top-0 left-0 right-0 h-1 transition-colors duration-300 ${
                    isNavy
                      ? "bg-[#A60F2B] group-hover:bg-[#C5CCE0]"
                      : "bg-[#043F8C] group-hover:bg-[#A60F2B]"
                  }`} />

                  <div className={`flex flex-col md:flex-row ${!isNavy ? "md:flex-row-reverse" : ""} items-stretch`}>

                    {/* Icon panel */}
                    <div className={`flex-shrink-0 flex flex-col items-center justify-center px-10 py-10 md:py-12 md:w-56 relative overflow-hidden ${
                      isNavy ? "bg-[#021D42]/40" : "bg-[#043F8C]/8"
                    }`}>
                      {/* Faded number backdrop */}
                      <span className={`absolute font-mono font-black select-none leading-none pointer-events-none ${
                        isNavy ? "text-white/5" : "text-[#043F8C]/8"
                      }`} style={{ fontSize: "8rem", bottom: "-1rem", right: isNavy ? "-0.5rem" : "auto", left: !isNavy ? "-0.5rem" : "auto" }}>
                        {service.num}
                      </span>
                      <motion.div
                        whileHover={{ scale: 1.08 }}
                        transition={{ type: "spring", stiffness: 400, damping: 18 }}
                        className={`relative z-10 w-16 h-16 flex items-center justify-center mb-4 ${
                          isNavy ? "bg-[#A60F2B]" : "bg-[#043F8C]"
                        }`}
                      >
                        <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                      </motion.div>
                      <span className={`relative z-10 font-mono text-sm font-bold tracking-widest ${
                        isNavy ? "text-[#A60F2B]" : "text-[#A60F2B]"
                      }`}>
                        {service.num}
                      </span>
                    </div>

                    {/* Content panel */}
                    <div className={`flex-1 px-8 md:px-12 py-10 md:py-12 flex flex-col justify-center ${
                      isNavy ? "border-l border-white/10" : "border-l border-[#C5CCE0]"
                    } ${!isNavy ? "md:border-l-0 md:border-r border-[#C5CCE0]" : ""}`}>
                      <h2 className={`text-2xl md:text-3xl font-serif font-bold mb-5 ${
                        isNavy ? "text-white" : "text-[#043F8C]"
                      }`}>
                        {service.title}
                      </h2>
                      <p className={`leading-relaxed text-base md:text-lg ${
                        isNavy ? "text-[#C5CCE0]" : "text-[#4A6090]"
                      } [&_strong]:font-bold ${
                        isNavy ? "[&_strong]:text-white" : "[&_strong]:text-[#043F8C]"
                      }`}>
                        {service.content}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
