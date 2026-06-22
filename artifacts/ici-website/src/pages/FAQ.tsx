import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroPhoto from "@assets/dylan-gillis-KdeqA3aTnBY-unsplash_1781673269755.jpg";

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};

const FAQS = [
  {
    category: "About Ombuds Conflict Insight Services",
    items: [
      {
        q: "What is an organizational ombuds?",
        a: "An organizational ombuds is a confidential, impartial, and independent resource that helps members of an organization address concerns informally, and helps organizations learn more about themselves. Unlike formal HR processes, an ombuds does not adjudicate complaints, keep formal records, determine policy, or take other action on behalf of the organization. Instead, they help visitors explore options, navigate conflicts, and find pathways forward — without triggering a formal process the visitor may not want.",
        link: { href: "https://ioa.memberclicks.net/what-is-an-ombuds-", text: "Learn more from the International Ombuds Association" }
      },
      {
        q: "What are the four standards of ombuds practice?",
        a: "The International Ombuds Association (IOA) defines four core standards:",
        bullets: [
          { term: "Confidentiality", detail: "The ombuds holds all communications in strict confidence and does not reveal identifying information without consent." },
          { term: "Independence", detail: "The ombuds operates separately from other organizational entities and reports to the highest level of the organization for administrative support and institutional insight." },
          { term: "Impartiality", detail: "An ombuds advocates for fair processes, not for individuals or outcomes." },
          { term: "Informality", detail: "An ombuds does not participate in any formal adjudicative or administrative procedures, or determine policy, although ombuds can identify areas where new and updated policies and procedures can improve organizational health." }
        ]
      },
      {
        q: "How is an ombuds different from HR, Legal, or an EEO office?",
        a: "HR, Legal, and EEO offices are formal channels that generate records, have institutional obligations (including mandatory reporting duties in some cases), and can initiate binding processes. An ombuds is off the record by design — there are no formal case records, no mandatory reporting obligations triggered by a visit, and no outcomes that bind the organization or the visitor. This informality is what allows people to speak candidly and explore options they might not feel safe discussing elsewhere."
      },
      {
        q: "Who typically uses an organizational ombuds?",
        a: "Anyone within the scope of the program — employees, students, faculty, affiliates, or contractors depending on the program's charter. Visitors tend to come when they have a concern they want to think through privately, when they are unsure whether to escalate something formally, or when they want coaching on how to handle a difficult interpersonal or institutional situation themselves."
      }
    ]
  },
  {
    category: "ICI's Services",
    items: [
      {
        q: "What does ICI actually do?",
        a: "ICI helps organizations assess, design, launch, evaluate, and modernize ombuds programs and informal conflict management systems. Engagements range from building a program from scratch — including charter drafting, intake design, and governance frameworks — to evaluating an existing program, training leaders on how to interact with an ombuds function, and producing strategic health reports that surface organizational trends for leadership without compromising visitor confidentiality."
      },
      {
        q: "We already have an ombuds. Can ICI still help?",
        a: "Yes. Many ICI engagements involve existing programs. Common entry points include charter review and governance modernization, program benchmarking against best practices and guidance on meeting International Ombuds Association Program Certification standards, intake system redesign, confidential reporting framework improvements, or leadership briefings on how to use the ombuds function strategically. ICI can work alongside an existing ombuds or engage directly with program leadership.",
        inlineLinks: [{ text: "International Ombuds Association Program Certification standards", href: "https://ioa.memberclicks.net/certification-for-programs-and-offices" }]
      },
      {
        q: "Does ICI serve as an ombuds practitioner for organizations?",
        a: "ICI's primary work is advisory — program design, evaluation, and strategic architecture. For organizations that need interim or part-time ombuds coverage while building or transitioning a program, ICI can discuss options on a case-by-case basis during the initial consultation. In select engagements, ICI may provide 'demo' (confidential) services to organizational members, subject to specific constraints and scope."
      },
      {
        q: "What types of organizations does ICI work with?",
        a: "ICI advises a wide range of complex, mission-driven organizations, including businesses, law firms, medical institutions, school districts, colleges and universities, government agencies, nonprofits, professional associations, high-stakes event hosts, and executive search and legal advisory partners. Our methodologies are adaptable; if your organization manages complex institutional relationships, power dynamics, or recurring conflict patterns, our approach is likely a strong fit."
      },
      {
        q: "How is engagement pricing structured?",
        a: "We tailor engagements to the specific scope, complexity, and needs of your organization. During our initial discovery conversation, we will define the objectives and deliverables, after which we provide a clear proposal. We offer both project-based (fixed-fee) structures for discrete initiatives and retainer models for ongoing strategic advisory."
      },
      {
        q: "Do you work on-site or remotely?",
        a: "We support organizations globally. While many strategic advisory, design, and assessment tasks are highly efficient when handled remotely, we often travel on-site for stakeholder interviews, discovery sessions, or leadership workshops when doing so adds significant strategic value to the program."
      },
      {
        q: "How long does a typical engagement take?",
        a: "It depends on scope. A charter review or governance audit may take a few weeks. A full program build — from discovery through launch — typically spans three to six months. Strategic health reporting and ongoing advisory retainers are structured around the organization's calendar and reporting cycles. All engagements begin with a scoping conversation before any timeline is proposed."
      }
    ]
  },
  {
    category: "Confidentiality & Ethics",
    items: [
      {
        q: "Is my initial inquiry to ICI confidential?",
        a: "Yes. Contacting ICI for an initial consultation does not create a public record, does not initiate a formal process, and does not obligate your organization to any engagement. ICI treats all exploratory conversations with discretion."
      },
      {
        q: "Does downloading a resource from ICI create a consultant-client relationship?",
        a: "No. Resources available on this site are provided for educational and informational purposes only. Downloading materials does not establish a privileged consultant-client relationship, initiate an ombuds engagement, or constitute formal legal or compliance advice."
      },
      {
        q: "How do you ensure confidentiality during an engagement?",
        a: "Confidentiality is the cornerstone of our practice. We adhere to the highest ethical standards of the ombuds profession. When we work with your organization, we establish clear protocols for data handling, information sharing, and record-keeping that prioritize the privacy and safety of those we serve, consistent with applicable laws and your organizational policy."
      },
      {
        q: "Is ICI affiliated with the International Ombuds Association (IOA)?",
        a: "ICI's work is grounded in IOA standards of practice and aligned with its ethical framework. However, ICI is an independent advisory practice and is not an official arm or affiliate of the IOA. Clients should always verify that any ombuds program they build or operate is fully compliant with current IOA standards and applicable institutional policies."
      }
    ]
  },
  {
    category: "Getting Started",
    items: [
      {
        q: "What should we prepare before the initial conversation?",
        a: "Nothing formal is required. It helps to have a general sense of your organization's size, the conflict challenge or opportunity you are facing, and any constraints (timeline, budget, existing HR or legal structures) that are relevant. ICI will guide the conversation from there."
      },
      {
        q: "How do we begin working with ICI?",
        a: "The best first step is a confidential discovery conversation. You can schedule one directly through the Calendly link on this site or submit an inquiry through the Contact page. There is no obligation — just a focused exchange about where your organization is and what better might look like.",
        inlineLinks: [{ text: "Contact page", href: "/contact" }]
      }
    ]
  }
];

function renderWithInlineLinks(text: string, inlineLinks?: { text: string; href: string }[]) {
  if (!inlineLinks?.length) return text;
  const parts: (string | JSX.Element)[] = [text];
  inlineLinks.forEach(({ text: phrase, href }) => {
    const next: (string | JSX.Element)[] = [];
    parts.forEach((part) => {
      if (typeof part !== "string") { next.push(part); return; }
      const idx = part.indexOf(phrase);
      if (idx === -1) { next.push(part); return; }
      if (idx > 0) next.push(part.slice(0, idx));
      next.push(
        <a key={href} href={href} target="_blank" rel="noopener noreferrer"
          className="text-[#043F8C] font-semibold hover:text-[#A60F2B] transition-colors underline-offset-2 hover:underline">
          {phrase}
        </a>
      );
      if (idx + phrase.length < part.length) next.push(part.slice(idx + phrase.length));
    });
    parts.splice(0, parts.length, ...next);
  });
  return parts;
}

function AccordionItem({ q, a, bullets, inlineLinks, link, isOpen, onToggle }: { q: string; a: string; bullets?: { term: string; detail: string }[]; inlineLinks?: { text: string; href: string }[]; link?: { href: string; text: string }; isOpen: boolean; onToggle: () => void }) {
  return (
    <motion.div variants={FADE_UP} className="border-b border-[#C5CCE0] last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-base font-serif text-[#043F8C] group-hover:text-[#A60F2B] transition-colors leading-snug pr-2">
          {q}
        </span>
        <ChevronDown
          className={`flex-shrink-0 h-5 w-5 mt-0.5 text-[#4A6090] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-[#4A6090] leading-relaxed text-sm md:text-base">
              {renderWithInlineLinks(a, inlineLinks)}
            </p>
            {bullets && (
              <ul className="mt-3 space-y-2">
                {bullets.map((b, i) => (
                  <li key={i} className="flex gap-3 text-sm md:text-base text-[#4A6090] leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#A60F2B] flex-shrink-0" />
                    <span><span className="font-semibold text-[#043F8C]">{b.term}:</span> {b.detail}</span>
                  </li>
                ))}
              </ul>
            )}
            {link && (
              <p className="pb-5 mt-3 text-sm">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#043F8C] font-semibold hover:text-[#A60F2B] transition-colors underline-offset-2 hover:underline"
                >
                  {link.text} →
                </a>
              </p>
            )}
            {!link && <div className="pb-5" />}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openItem, setOpenItem] = useState<string | null>("0-0");

  const toggle = (key: string) => setOpenItem(prev => prev === key ? null : key);

  return (
    <Layout>
      <Helmet>
        <title>FAQ — Institutional Conflict Intelligence</title>
        <meta name="description" content="Frequently asked questions about ombuds programs, ICI's advisory services, confidentiality standards, and how to get started." />
        <meta property="og:title" content="FAQ — Institutional Conflict Intelligence" />
        <meta property="og:description" content="Frequently asked questions about ombuds programs, ICI's advisory services, confidentiality standards, and how to get started." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ici.com/faq" />
      </Helmet>

      {/* Hero */}
      <section
        className="relative text-white pt-24 pb-16 border-b-[6px] border-[#A60F2B] overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0B52A8 0%, #043F8C 45%, #021D42 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <img src={heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.30]" />
          <div className="absolute inset-0 bg-[#021D42]/40" />
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="fq1" cx="78%" cy="18%" r="38%">
                <stop offset="0%" stopColor="#C5CCE0" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#C5CCE0" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="fq2" cx="12%" cy="85%" r="32%">
                <stop offset="0%" stopColor="#4A6090" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#4A6090" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#fq1)" />
            <rect width="100%" height="100%" fill="url(#fq2)" />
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
            <p className="text-[#C5CCE0] text-sm font-semibold tracking-widest uppercase mb-4">FAQ</p>
            <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight mb-4">Frequently Asked<br />Questions</h1>
            <div className="w-16 h-[3px] bg-[#A60F2B]"></div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Body */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={STAGGER}
            className="space-y-16"
          >
            {FAQS.map((section, si) => (
              <motion.div key={si} variants={FADE_UP}>
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#043F8C]">{section.category}</h2>
                  <div className="flex-1 h-px bg-[#C5CCE0]" />
                </div>
                <motion.div variants={STAGGER} className="bg-[#EEF2FA] px-6 md:px-8 rounded-none border-l-4 border-[#043F8C]">
                  {section.items.map((item, ii) => (
                    <AccordionItem
                      key={ii}
                      q={item.q}
                      a={item.a}
                      bullets={'bullets' in item ? item.bullets : undefined}
                      inlineLinks={'inlineLinks' in item ? item.inlineLinks : undefined}
                      link={'link' in item ? item.link : undefined}
                      isOpen={openItem === `${si}-${ii}`}
                      onToggle={() => toggle(`${si}-${ii}`)}
                    />
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#EEF2FA] border-t border-[#C5CCE0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={STAGGER}
          >
            <motion.h2 variants={FADE_UP} className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-[#043F8C] mb-4">
              Still have questions?
            </motion.h2>
            <motion.p variants={FADE_UP} className="text-[#4A6090] mb-8 leading-relaxed">
              Every engagement begins with a confidential conversation. Reach out directly and we'll respond promptly.
            </motion.p>
            <motion.div variants={FADE_UP} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-[#A60F2B] hover:bg-[#8B0C23] text-white rounded-none h-14 px-8 text-base">
                <a href="https://calendly.com/ici-consulting/ici-business-meeting" target="_blank" rel="noopener noreferrer">Schedule a Consultation</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-[#043F8C] text-[#043F8C] hover:bg-[#043F8C]/5 rounded-none h-14 px-8 text-base">
                <a href="/contact">Send an Inquiry</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
