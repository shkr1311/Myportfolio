"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/data/config";
import { Send, MapPin, Mail, Phone, Download, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/utils/cn";

// Zod Schema for form validation
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(5, "Subject must be at least 5 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    try {
      // In a real implementation, this would call an API endpoint (e.g., using Resend or EmailJS)
      // fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) })
      await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate API delay
      setIsSubmitted(true);
      setSubmitError(false);
      reset();
      
      // Auto reset success state after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      setSubmitError(true);
    }
  };

  return (
    <SectionWrapper id="contact" className="bg-bg-primary relative min-h-screen">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-[600px] bg-accent/10 blur-[150px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl font-bold md:text-5xl lg:text-6xl text-white mb-6"
          >
            Let&apos;s Build Something<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-highlight">Data-Driven</span> Together
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-secondary max-w-3xl mx-auto text-lg md:text-xl"
          >
            I&apos;m currently looking for opportunities as a Data Analyst, Business Analyst, BI Analyst, or Entry-Level Data Scientist. If you think I&apos;d be a great fit for your team, I&apos;d love to connect.
          </motion.p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 mb-24">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="grid gap-4 flex-grow">
              
              {/* Email Card */}
              <a href={`mailto:${siteConfig.email}`} className="block h-full group">
                <GlassCard interactive className="h-full flex items-center gap-6 p-6 border-white/5 hover:border-accent/40 hover:bg-white/5 transition-all">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-accent ring-1 ring-white/10 group-hover:scale-110 group-hover:bg-accent/10 transition-all duration-300">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted mb-1 font-mono uppercase tracking-wider">Email</p>
                    <p className="text-white font-medium md:text-lg break-all group-hover:text-accent transition-colors">
                      {siteConfig.email}
                    </p>
                  </div>
                </GlassCard>
              </a>

              {/* Phone Card */}
              <a href={`tel:${siteConfig.phone}`} className="block h-full group">
                <GlassCard interactive className="h-full flex items-center gap-6 p-6 border-white/5 hover:border-accent/40 hover:bg-white/5 transition-all">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-accent ring-1 ring-white/10 group-hover:scale-110 group-hover:bg-accent/10 transition-all duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted mb-1 font-mono uppercase tracking-wider">Phone</p>
                    <p className="text-white font-medium md:text-lg group-hover:text-accent transition-colors">
                      {siteConfig.phone}
                    </p>
                  </div>
                </GlassCard>
              </a>

              <div className="grid grid-cols-2 gap-4">
                {/* Location Card */}
                <GlassCard className="flex flex-col items-center justify-center gap-3 p-6 text-center border-white/5 group hover:border-white/20 transition-all">
                  <div className="text-text-muted group-hover:text-white transition-colors">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted mb-1 font-mono uppercase tracking-wider">Location</p>
                    <p className="text-white font-medium text-sm">{siteConfig.location}</p>
                  </div>
                </GlassCard>

                {/* Status Card */}
                <GlassCard className="flex flex-col items-center justify-center gap-3 p-6 text-center border-white/5 group hover:border-success/30 transition-all">
                  <div className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75"></span>
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-success"></span>
                  </div>
                  <div>
                    <p className="text-xs text-text-muted mb-1 font-mono uppercase tracking-wider">Status</p>
                    <p className="text-success font-medium text-sm">{siteConfig.availability}</p>
                  </div>
                </GlassCard>
              </div>

              {/* Socials Row */}
              <div className="grid grid-cols-2 gap-4">
                <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="block h-full group">
                  <GlassCard interactive className="h-full flex flex-col items-center justify-center gap-3 p-6 border-white/5 hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/10 transition-all">
                    <LinkedinIcon className="w-6 h-6 text-text-muted group-hover:text-[#0A66C2] transition-colors" />
                    <span className="font-medium text-white group-hover:text-[#0A66C2] transition-colors">LinkedIn</span>
                  </GlassCard>
                </a>
                
                <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="block h-full group">
                  <GlassCard interactive className="h-full flex flex-col items-center justify-center gap-3 p-6 border-white/5 hover:border-white/50 hover:bg-white/10 transition-all">
                    <GithubIcon className="w-6 h-6 text-text-muted group-hover:text-white transition-colors" />
                    <span className="font-medium text-white transition-colors">GitHub</span>
                  </GlassCard>
                </a>
              </div>

              {/* Resume Download */}
              <a href={siteConfig.resume} target="_blank" rel="noopener noreferrer" className="block group">
                <GlassCard interactive className="flex items-center justify-center gap-3 p-6 border-white/5 hover:border-accent/40 hover:bg-accent/5 transition-all">
                  <Download size={20} className="text-accent group-hover:translate-y-0.5 transition-transform" />
                  <span className="font-medium text-white group-hover:text-accent transition-colors">Download Resume</span>
                </GlassCard>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <GlassCard className="p-8 md:p-10 border-white/10 bg-white/[0.02] shadow-2xl h-full">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex h-full min-h-[400px] flex-col items-center justify-center text-center"
                  >
                    <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-success/10 text-success ring-1 ring-success/30 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                      <CheckCircle2 size={48} />
                    </div>
                    <h3 className="mb-4 font-heading text-3xl font-bold text-white">Message Sent Successfully!</h3>
                    <p className="text-lg text-text-secondary max-w-md">
                      Thank you for reaching out. I&apos;ll get back to you as soon as possible.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)} 
                    className="flex flex-col gap-6"
                  >
                    {submitError && (
                      <div className="rounded-xl border border-error/50 bg-error/10 p-4 flex items-center gap-3 text-error">
                        <AlertCircle size={20} />
                        <p className="text-sm font-medium">Failed to send message. Please try again or email directly.</p>
                      </div>
                    )}

                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium text-text-secondary ml-1">Name</label>
                        <input 
                          {...register("name")}
                          type="text" 
                          id="name" 
                          placeholder="John Doe"
                          className={cn(
                            "w-full rounded-xl border bg-white/5 px-4 py-3 text-white placeholder-white/20 outline-none transition-all focus:bg-white/10",
                            errors.name ? "border-error focus:ring-1 focus:ring-error" : "border-white/10 focus:border-accent/50 focus:ring-1 focus:ring-accent/50"
                          )}
                        />
                        {errors.name && <p className="text-xs text-error mt-1 ml-1">{errors.name.message}</p>}
                      </div>
                      
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-text-secondary ml-1">Email</label>
                        <input 
                          {...register("email")}
                          type="email" 
                          id="email" 
                          placeholder="john@example.com"
                          className={cn(
                            "w-full rounded-xl border bg-white/5 px-4 py-3 text-white placeholder-white/20 outline-none transition-all focus:bg-white/10",
                            errors.email ? "border-error focus:ring-1 focus:ring-error" : "border-white/10 focus:border-accent/50 focus:ring-1 focus:ring-accent/50"
                          )}
                        />
                        {errors.email && <p className="text-xs text-error mt-1 ml-1">{errors.email.message}</p>}
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium text-text-secondary ml-1">Subject</label>
                      <input 
                        {...register("subject")}
                        type="text" 
                        id="subject" 
                        placeholder="Data Analysis Project / Job Opportunity"
                        className={cn(
                          "w-full rounded-xl border bg-white/5 px-4 py-3 text-white placeholder-white/20 outline-none transition-all focus:bg-white/10",
                          errors.subject ? "border-error focus:ring-1 focus:ring-error" : "border-white/10 focus:border-accent/50 focus:ring-1 focus:ring-accent/50"
                        )}
                      />
                      {errors.subject && <p className="text-xs text-error mt-1 ml-1">{errors.subject.message}</p>}
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium text-text-secondary ml-1">Message</label>
                      <textarea 
                        {...register("message")}
                        id="message" 
                        rows={6}
                        placeholder="Tell me about your project, goals, or the role you are hiring for..."
                        className={cn(
                          "w-full resize-none rounded-xl border bg-white/5 px-4 py-3 text-white placeholder-white/20 outline-none transition-all focus:bg-white/10",
                          errors.message ? "border-error focus:ring-1 focus:ring-error" : "border-white/10 focus:border-accent/50 focus:ring-1 focus:ring-accent/50"
                        )}
                      />
                      {errors.message && <p className="text-xs text-error mt-1 ml-1">{errors.message.message}</p>}
                    </div>
                    
                    <Button 
                      type="submit" 
                      variant="primary" 
                      size="lg" 
                      className="mt-4 w-full md:w-auto md:self-start group overflow-hidden"
                      isLoading={isSubmitting}
                      rightIcon={
                        <Send size={18} className={cn(
                          "transition-all duration-500",
                          isSubmitting ? "translate-x-12 opacity-0" : "group-hover:translate-x-1 group-hover:-translate-y-1"
                        )} />
                      }
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </GlassCard>
          </motion.div>
        </div>

        {/* Recruiter CTA Panel */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-8 md:p-12 text-center relative overflow-hidden group"
        >
          {/* Animated gradient border effect */}
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-accent via-highlight to-accent-secondary opacity-0 group-hover:opacity-20 transition-opacity duration-1000 blur-xl" />
          
          <div className="relative z-10">
            <h3 className="mb-6 font-heading text-2xl md:text-3xl font-bold text-white">
              Currently Open for Full-Time Opportunities
            </h3>
            
            <div className="mb-8 flex flex-wrap justify-center gap-3">
              {["Data Analyst", "Business Analyst", "BI Analyst", "Entry-Level Data Scientist"].map((role) => (
                <span key={role} className="rounded-full bg-white/10 border border-white/10 px-5 py-2 text-sm font-medium text-white backdrop-blur-md">
                  {role}
                </span>
              ))}
            </div>
            
            <div className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-6 py-2 text-sm font-medium text-success">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success"></span>
              </span>
              Immediate Joiner
            </div>
          </div>
        </motion.div>

      </div>
    </SectionWrapper>
  );
}
