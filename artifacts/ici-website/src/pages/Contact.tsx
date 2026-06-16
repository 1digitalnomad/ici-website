import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertCircle, CheckCircle2 } from "lucide-react";

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  corporateEntity: z.string().min(2, "Corporate entity / Institution name is required"),
  professionalTitle: z.string().min(2, "Professional title is required"),
  email: z.string().email("A valid email address is required"),
  phone: z.string().optional(),
  sector: z.string().min(1, "Sector is required"),
  serviceTrack: z.string().min(1, "Service track is required"),
  disclaimerAccepted: z.boolean().refine(val => val === true, {
    message: "You must acknowledge and accept these terms to proceed.",
  }),
});

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      corporateEntity: "",
      professionalTitle: "",
      email: "",
      phone: "",
      sector: "",
      serviceTrack: "",
      disclaimerAccepted: false,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // No backend per requirements, just show success state
    setIsSubmitted(true);
  }

  return (
    <Layout>
      <Helmet>
        <title>Contact ICI | Strategic Consultation & Procurement Intake</title>
        <meta name="description" content="Submit a strategic consultation inquiry to Institutional Conflict Intelligence. B2B procurement channel for ombuds and conflict advisory services." />
        <meta property="og:title" content="Contact ICI | Strategic Consultation & Procurement Intake" />
        <meta property="og:description" content="Submit a strategic consultation inquiry to Institutional Conflict Intelligence. B2B procurement channel for ombuds and conflict advisory services." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ici.com/contact" />
      </Helmet>

      {/* Header */}
      <section
        className="relative text-white pt-24 pb-16 border-b-[6px] border-[#A60F2B] overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0B52A8 0%, #043F8C 45%, #021D42 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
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
            <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight mb-6">Strategic Consultation Intake</h1>
            <p className="text-xl text-[#C5CCE0] font-light">
              Initiate a confidential discussion regarding institutional systems design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 bg-[#EEF2FA]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={FADE_UP}
            className="bg-white p-8 md:p-12 border border-[#C5CCE0] shadow-sm"
          >
            {isSubmitted ? (
              <div className="text-center py-12" data-testid="container-success-message">
                <CheckCircle2 className="w-16 h-16 text-[#043F8C] mx-auto mb-6" />
                <h2 className="text-2xl font-serif text-[#043F8C] mb-4">Your inquiry has been received.</h2>
                <p className="text-[#4A6090] text-lg">
                  ICI will review your submission and follow up through appropriate channels. Thank you.
                </p>
                <Button 
                  onClick={() => setIsSubmitted(false)} 
                  variant="outline" 
                  className="mt-8 rounded-none border-[#043F8C] text-[#043F8C]"
                  data-testid="button-reset-form"
                >
                  Submit Another Inquiry
                </Button>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8" data-testid="form-contact">

                  {/* Intro copy */}
                  <div className="border-l-4 border-[#043F8C] pl-5">
                    <h2 className="text-xl font-serif font-bold text-[#043F8C] mb-2">Start the conversation.</h2>
                    <p className="text-[#4A6090] text-sm leading-relaxed">
                      This intake form routes your inquiry directly to ICI's principal advisor. Completing it takes under two minutes and gives us the context we need to respond meaningfully — rather than with a generic reply. There is no obligation. If your situation fits our scope, we will propose a focused, confidential consultation at no initial cost.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[#043F8C] font-medium">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="" className="rounded-none border-[#C5CCE0] focus-visible:ring-[#043F8C]" data-testid="input-fullname" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="corporateEntity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[#043F8C] font-medium">Corporate Entity / Institution Name</FormLabel>
                          <FormControl>
                            <Input placeholder="" className="rounded-none border-[#C5CCE0] focus-visible:ring-[#043F8C]" data-testid="input-entity" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="professionalTitle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[#043F8C] font-medium">Professional Title</FormLabel>
                          <FormControl>
                            <Input placeholder="" className="rounded-none border-[#C5CCE0] focus-visible:ring-[#043F8C]" data-testid="input-title" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[#043F8C] font-medium">Email Address</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="" className="rounded-none border-[#C5CCE0] focus-visible:ring-[#043F8C]" data-testid="input-email" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[#043F8C] font-medium">Phone <span className="text-[#4A6090] font-normal">(optional)</span></FormLabel>
                            <FormControl>
                              <Input type="tel" placeholder="" className="rounded-none border-[#C5CCE0] focus-visible:ring-[#043F8C]" data-testid="input-phone" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="sector"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[#043F8C] font-medium">Sector</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="rounded-none border-[#C5CCE0] focus:ring-[#043F8C]" data-testid="select-sector">
                                  <SelectValue placeholder="Select a sector" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="rounded-none border-[#C5CCE0]">
                                <SelectItem value="Colleges & Universities">Colleges & Universities</SelectItem>
                                <SelectItem value="Government Agencies">Government Agencies</SelectItem>
                                <SelectItem value="Mission-Driven & NGOs">Mission-Driven & NGOs</SelectItem>
                                <SelectItem value="High-Stakes Event Hosts">High-Stakes Event Hosts</SelectItem>
                                <SelectItem value="Advisory & Search Partners">Advisory & Search Partners</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="serviceTrack"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[#043F8C] font-medium">Service Track of Interest</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="rounded-none border-[#C5CCE0] focus:ring-[#043F8C]" data-testid="select-service-track">
                                  <SelectValue placeholder="Select a track" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="rounded-none border-[#C5CCE0]">
                                <SelectItem value="System Design">System Design</SelectItem>
                                <SelectItem value="Audit">Audit</SelectItem>
                                <SelectItem value="Retainer Support">Retainer Support</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <div className="border-2 border-[#A60F2B] bg-[#EEF2FA] p-4 flex items-start gap-4">
                    <AlertCircle className="w-6 h-6 text-[#A60F2B] shrink-0 mt-0.5" />
                    <p className="text-sm font-bold text-[#043F8C]" data-testid="text-warning-notice">
                      Notice: This is a commercial procurement channel. Do not include personally identifiable employee names, active legal complaints, or specific open grievance details within this intake portal.
                    </p>
                  </div>

                  {/* Disclaimer of Advice & Implied Relationship */}
                  <FormField
                    control={form.control}
                    name="disclaimerAccepted"
                    render={({ field }) => (
                      <FormItem className="border border-[#C5CCE0] bg-[#EEF2FA] p-5 space-y-0">
                        <div className="mb-3">
                          <p className="text-xs font-bold text-[#043F8C] uppercase tracking-widest mb-2">Disclaimer of Advice &amp; Implied Relationship</p>
                          <p className="text-xs text-[#4A6090] leading-relaxed">
                            By downloading or interacting with ICI sample organizational tools, you acknowledge that these resources are provided strictly for educational and illustrative purposes to demonstrate macro systems methodology. Interaction with these templates does not constitute formal legal advice, psychological counseling, or the establishment of a professional-client or ombuds-visitor relationship with ICI. These resources are not a substitute for formal internal dispute resolution channels or professional legal counsel.
                          </p>
                        </div>
                        <div className="flex items-start gap-3 pt-1">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              className="mt-0.5 rounded-none border-[#043F8C] data-[state=checked]:bg-[#043F8C] data-[state=checked]:border-[#043F8C]"
                              data-testid="checkbox-disclaimer"
                            />
                          </FormControl>
                          <FormLabel className="text-sm font-medium text-[#043F8C] leading-snug cursor-pointer">
                            I acknowledge and accept these terms.
                          </FormLabel>
                        </div>
                        <FormMessage className="pt-1" />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full h-14 text-base rounded-none bg-[#043F8C] hover:bg-[#033478] text-white" data-testid="button-submit-inquiry">
                    Submit Inquiry
                  </Button>
                </form>
              </Form>
            )}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
