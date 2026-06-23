import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import heroPhoto from "@assets/linkedin-sales-solutions-nISqmehpBQk-unsplash_1781673169749.jpg";

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

const SERVICES: { title: string; content: React.ReactNode }[] = [
  {
    title: "Ombuds Program Development",
    content: <>Feasibility assessments, programmatic charter drafting, operational blueprints, and live pilot execution. ICI architects ombuds programs from charter to launch—designing governance structures, drafting terms of reference aligned to IOA Standards of Practice, and executing live visitor coaching pilots that build institutional trust before formal rollout. <strong>Where institutional confidentiality perimeters permit, we execute calibrated demo coaching tracks that let leadership and constituents experience informal options-mapping firsthand during the development window. We specialize in rapid-deployment frameworks for professional associations, large-scale events, and complex multi-partner practices.</strong></>
  },
  {
    title: "Conflict Systems Assessment",
    content: <>Qualitative diagnostics, trust-gap evaluations, and escalation-avoidance options memos. Through structured confidential inquiry, ICI diagnoses where informal resolution infrastructure is missing, overwhelmed, or misaligned—delivering tactical recommendations that reduce unnecessary escalation to formal grievance channels. <strong>We routinely integrate our qualitative diagnostic methodologies into broader law firm client-defense, restructuring, or professional practice evaluations, delivering insights cleanly insulated within a firm's privilege workflows.</strong></>
  },
  {
    title: "Search & Selection Support",
    content: <>Strategic role mapping, core competency frameworks, and onboarding plans for successor ombuds talent. ICI supports institutional search committees with position architecture, competency alignment, and structured onboarding frameworks that ensure new ombuds practitioners are positioned for credibility and effectiveness from day one.</>
  },
  {
    title: "Leadership Advisory Support",
    content: <>High-level pattern interpretation, climate briefings, and tactical messaging guidance for senior leadership. ICI translates aggregated, de-identified conflict intelligence into organizational health insights—equipping C-suite executives, executive boards, <strong>agency heads, and managing partners</strong> with the pattern analysis needed for proactive decision-making.</>
  },
  {
    title: "Training & Systemic Dialogue",
    content: <>Conflict competence toolkits, custom scenario-based vignettes, and culture repair blueprints. From facilitated workshops to bespoke simulation scenarios, ICI builds institutional conflict competence at scale—training leadership, staff, and governance bodies to navigate friction earlier, more constructively, and with lasting structural effect.</>
  },
  {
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
          {/* Photo background — layer 1 */}
          <img src={heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.30]" />
          {/* Navy dampening overlay — layer 2 */}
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

      {/* Services List */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={STAGGER}
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
          >
            {SERVICES.map((service, index) => (
              <motion.article 
                key={index} 
                variants={FADE_UP} 
                className="group relative"
                data-testid={`article-service-${index}`}
              >
                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-[#C5CCE0] group-hover:border-[#A60F2B] transition-colors duration-300"></div>
                <div className="pt-8 pl-8 pr-4">
                  <h2 className="text-2xl font-serif text-[#043F8C] mb-4">{service.title}</h2>
                  <p className="text-[#4A6090] leading-relaxed">
                    {service.content}
                  </p>
                </div>
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-[#C5CCE0] group-hover:border-[#A60F2B] transition-colors duration-300"></div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
