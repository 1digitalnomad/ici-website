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
import { AlertCircle, CheckCircle2 } from "lucide-react";

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  corporateEntity: z.string().min(2, "Corporate entity / Institution name is required"),
  professionalTitle: z.string().min(2, "Professional title is required"),
  sector: z.string().min(1, "Sector is required"),
  serviceTrack: z.string().min(1, "Service track is required"),
});

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      corporateEntity: "",
      professionalTitle: "",
      sector: "",
      serviceTrack: "",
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
      <section className="bg-[#1A1A1E] text-white pt-24 pb-16 border-b-[6px] border-[#6E2733]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={FADE_UP} className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-serif mb-6">Strategic Consultation Intake</h1>
            <p className="text-xl text-[#C8CCD1] font-light">
              Initiate a confidential discussion regarding institutional systems design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 bg-[#F1F0ED]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={FADE_UP}
            className="bg-white p-8 md:p-12 border border-[#C8CCD1] shadow-sm"
          >
            {isSubmitted ? (
              <div className="text-center py-12" data-testid="container-success-message">
                <CheckCircle2 className="w-16 h-16 text-[#1A1A1E] mx-auto mb-6" />
                <h2 className="text-2xl font-serif text-[#1A1A1E] mb-4">Your inquiry has been received.</h2>
                <p className="text-[#6B717A] text-lg">
                  ICI will review your submission and follow up through appropriate channels. Thank you.
                </p>
                <Button 
                  onClick={() => setIsSubmitted(false)} 
                  variant="outline" 
                  className="mt-8 rounded-none border-[#1A1A1E] text-[#1A1A1E]"
                  data-testid="button-reset-form"
                >
                  Submit Another Inquiry
                </Button>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8" data-testid="form-contact">
                  
                  <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[#1A1A1E] font-medium">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="" className="rounded-none border-[#C8CCD1] focus-visible:ring-[#1A1A1E]" data-testid="input-fullname" {...field} />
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
                          <FormLabel className="text-[#1A1A1E] font-medium">Corporate Entity / Institution Name</FormLabel>
                          <FormControl>
                            <Input placeholder="" className="rounded-none border-[#C8CCD1] focus-visible:ring-[#1A1A1E]" data-testid="input-entity" {...field} />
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
                          <FormLabel className="text-[#1A1A1E] font-medium">Professional Title</FormLabel>
                          <FormControl>
                            <Input placeholder="" className="rounded-none border-[#C8CCD1] focus-visible:ring-[#1A1A1E]" data-testid="input-title" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="sector"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[#1A1A1E] font-medium">Sector</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="rounded-none border-[#C8CCD1] focus:ring-[#1A1A1E]" data-testid="select-sector">
                                  <SelectValue placeholder="Select a sector" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="rounded-none border-[#C8CCD1]">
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
                            <FormLabel className="text-[#1A1A1E] font-medium">Service Track of Interest</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="rounded-none border-[#C8CCD1] focus:ring-[#1A1A1E]" data-testid="select-service-track">
                                  <SelectValue placeholder="Select a track" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="rounded-none border-[#C8CCD1]">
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

                  <div className="border-2 border-[#6E2733] bg-[#F1F0ED] p-4 flex items-start gap-4">
                    <AlertCircle className="w-6 h-6 text-[#6E2733] shrink-0 mt-0.5" />
                    <p className="text-sm font-bold text-[#1A1A1E]" data-testid="text-warning-notice">
                      Notice: This is a commercial procurement channel. Do not include personally identifiable employee names, active legal complaints, or specific open grievance details within this intake portal.
                    </p>
                  </div>

                  <Button type="submit" className="w-full h-14 text-base rounded-none bg-[#1A1A1E] hover:bg-[#2c2c31] text-white" data-testid="button-submit-inquiry">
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
