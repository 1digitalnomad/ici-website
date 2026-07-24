import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useState } from "react";
import heroPhoto from "@assets/dylan-gillis-KdeqA3aTnBY-unsplash_1781673269755.jpg";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

const RESOURCES = [
  {
    title: "The Interactive Conflict Mapping Tool",
    description: "A visual, self-directed worksheet enabling users to map internal power dynamics, informal lines of influence, and potential operational moves.",
    pdf: "/ICI_Conflict_Mapping_Sampler_Worksheet.pdf"
  },
  {
    title: "The 'Key Moments' Preparation Worksheet",
    description: "A structured framework that coaches personnel on de-escalation scripts and communication strategies before entering high-stakes or high-friction conversations."
  },
  {
    title: "The Digital Resource & De-escalation Library",
    description: "Sample instructional scripts, actionable conflict checklists, and standalone 'How-to-Ombuds' guidance briefs demonstrating macro-level organizational health principles."
  }
];

export default function Resources() {
  const [modalOpen, setModalOpen] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [activeResource, setActiveResource] = useState<number | null>(null);
  const [pendingResource, setPendingResource] = useState<number | null>(null);

  const handleDownloadClick = (index: number) => {
    setPendingResource(index);
    setTermsAccepted(false);
    setModalOpen(true);
  };

  const handleProceed = () => {
    if (termsAccepted && pendingResource !== null) {
      const resource = RESOURCES[pendingResource] as typeof RESOURCES[0] & { pdf?: string };
      if (resource.pdf) {
        window.open(resource.pdf, "_blank", "noopener,noreferrer");
      } else {
        setActiveResource(pendingResource);
      }
      setModalOpen(false);
    }
  };

  return (
    <Layout>
      <Helmet>
        <title>Resources | ICI — Conflict Management Tools & Worksheets</title>
        <meta name="description" content="Access ICI educational conflict management tools and de-escalation resources. For informational purposes only." />
        <meta property="og:title" content="Resources | ICI — Conflict Management Tools & Worksheets" />
        <meta property="og:description" content="Access ICI educational conflict management tools and de-escalation resources. For informational purposes only." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ici.com/resources" />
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
              <radialGradient id="rg1" cx="78%" cy="18%" r="38%">
                <stop offset="0%" stopColor="#C5CCE0" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#C5CCE0" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="rg2" cx="12%" cy="85%" r="32%">
                <stop offset="0%" stopColor="#4A6090" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#4A6090" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#rg1)" />
            <rect width="100%" height="100%" fill="url(#rg2)" />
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
            <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight mb-6">Resource Hub</h1>
            <p className="text-xl text-[#C5CCE0] font-light">
              Educational frameworks and macro systems methodology tools.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Page Disclaimer */}
      <section className="bg-[#EEF2FA] border-b border-[#C5CCE0] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border-l-4 border-[#4A6090] p-6 text-sm text-[#043F8C]" data-testid="text-page-disclaimer">
            <strong>Disclaimer of Advice & Implied Relationship.</strong> By downloading or using ICI sample resources, you acknowledge that the materials are educational and illustrative only. They do not constitute legal advice, HR advice, psychological counseling, crisis services, formal complaint intake, or an ombuds visitor engagement. Use of the materials does not create a client relationship, privileged relationship, or duty to act. Do not submit names, specific grievances, protected records, or emergency information through public website forms. For urgent safety issues, contact emergency services or the appropriate formal channel.
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={STAGGER}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8"
          >
            {RESOURCES.map((resource, index) => (
              <motion.div 
                key={index} 
                variants={FADE_UP} 
                className="bg-[#EEF2FA] flex flex-col justify-between p-8 border border-[#C5CCE0]"
                data-testid={`card-resource-${index}`}
              >
                <div>
                  <h3 className="text-xl font-serif text-[#043F8C] mb-4">{resource.title}</h3>
                  <p className="text-[#4A6090] mb-8">{resource.description}</p>
                </div>
                <div>
                  {activeResource === index ? (
                    <p className="text-sm font-medium text-[#A60F2B]" data-testid={`text-resource-status-${index}`}>
                      This resource will be available soon. Check back shortly.
                    </p>
                  ) : (
                    <Button 
                      onClick={() => handleDownloadClick(index)}
                      className="w-full bg-[#043F8C] hover:bg-[#033478] text-white rounded-none"
                      data-testid={`button-download-${index}`}
                    >
                      Download Tool
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Survey card — full width */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={FADE_UP}
            className="bg-[#043F8C] p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
          >
            <div>
              <p className="text-xs font-mono tracking-widest text-[#A60F2B] uppercase mb-2">Self-Assessment</p>
              <h3 className="text-2xl font-serif font-bold text-white mb-3">Institutional Conflict Readiness Survey</h3>
              <p className="text-[#C5CCE0] text-sm leading-relaxed max-w-2xl">
                Not sure where your organization stands? Complete our brief survey to gauge your institution's current conflict infrastructure — and identify where informal resolution capacity may be missing or misaligned.
              </p>
            </div>
            <div className="flex-shrink-0">
              <a
                href="https://tally.so/r/QKXXG7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-12 px-8 bg-[#A60F2B] hover:bg-[#8B0C23] text-white text-sm font-medium transition-colors duration-200 whitespace-nowrap"
              >
                Take the Survey
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Terms of Use Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-[600px] rounded-none border-[#043F8C] p-0" data-testid="dialog-terms">
          <div className="bg-[#043F8C] text-white px-6 py-4">
            <DialogTitle className="text-xl font-serif">Terms of Use</DialogTitle>
          </div>
          <div className="p-6">
            <DialogDescription className="text-base text-[#043F8C] leading-relaxed mb-6">
              <strong>Disclaimer of Advice & Implied Relationship.</strong> By downloading or interacting with ICI sample organizational tools, you acknowledge that these resources are provided strictly for educational and illustrative purposes to demonstrate macro systems methodology. Interaction with these templates does not constitute formal legal advice, psychological counseling, or the establishment of a professional-client or ombuds-visitor relationship with ICI. These resources are not a substitute for formal internal dispute resolution channels or professional legal counsel.
            </DialogDescription>
            <div className="flex items-start space-x-3 mb-6">
              <Checkbox 
                id="terms" 
                checked={termsAccepted} 
                onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
                className="mt-1 border-[#043F8C] text-[#A60F2B]"
                data-testid="checkbox-terms"
              />
              <label htmlFor="terms" className="text-sm font-medium text-[#043F8C] cursor-pointer">
                I acknowledge and accept these terms.
              </label>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setModalOpen(false)} className="rounded-none border-[#C5CCE0] text-[#043F8C]" data-testid="button-cancel">
                Cancel
              </Button>
              <Button 
                onClick={handleProceed} 
                disabled={!termsAccepted}
                className="rounded-none bg-[#A60F2B] hover:bg-[#8B0C23] text-white"
                data-testid="button-proceed"
              >
                Proceed
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
