"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  HardHat,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SiInstagram, SiYoutube } from "@icons-pack/react-simple-icons";
import { Linkedin, Twitter } from "@/components/ui/brand-icons";

const serviceLinks = [
  { title: "General Building Construction", href: "/services/general-building-construction" },
  { title: "Civil Engineering & Infrastructure", href: "/services/civil-engineering-infrastructure" },
  { title: "Architectural Design Services", href: "/services/architectural-design-services" },
  { title: "Structural Engineering & Design", href: "/services/structural-engineering-design" },
  { title: "MEP Services", href: "/services/mep-services" },
  { title: "Renovation & Refurbishment", href: "/services/renovation-and-refurbishment" },
  { title: "Interior Finishes & Fit-Outs", href: "/services/interior-finishes-and-fit-outs" },
  { title: "Project Management & Consultancy", href: "/services/project-management-consultancy" },
  { title: "Material Supply & Delivery", href: "/services/material-supply-and-delivery" },
  { title: "Plant & Equipment Hire", href: "/services/plant-machinery-equipment-hire" },
];

const projectLinks = [
  { title: "Westlands Commercial Office Block", href: "/projects/garitonne-commercial-office-block" },
  { title: "Access Road & Stormwater Drainage", href: "/projects/regional-road-drainage-culverts" },
  { title: "Luxury Maisonettes & Estate", href: "/projects/karen-luxury-maisonettes-estate" },
  { title: "Industrial Warehouse & Factory", href: "/projects/industrial-warehouse-production-hub" },
  { title: "Institutional & Healthcare Campus", href: "/projects/institutional-healthcare-education-complex" },
  { title: "Commercial Refurbishment & Fit-Out", href: "/projects/commercial-renovation-and-fitout" },
  { title: "Explore Full Portfolio", href: "/projects" },
];

const companyLinks = [
  { title: "About Garitonne Construction", href: "/#about" },
  { title: "Concept to Handover Workflow", href: "/#about" },
  { title: "Plant, Machinery & Equipment", href: "/services/plant-machinery-equipment-hire" },
  { title: "Material Supply & Logistics", href: "/services/material-supply-and-delivery" },
  { title: "Request a Quote / BOQ Review", href: "/contact" },
  { title: "Site Gallery", href: "/#gallery" },
];

const socialLinks = [
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter / X" },
  { icon: SiInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: SiYoutube, href: "https://youtube.com", label: "YouTube" },
];

export default function FooterSubscribe() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-neutral-950 text-neutral-200 w-full border-t border-neutral-800">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 max-w-7xl">
        {/* ── TOP: TENDER BULLETIN & CONSTRUCTION UPDATES ───────────── */}
        <div className="border-b border-neutral-800 py-12 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Subscribe
              </h2>
              <p className="text-neutral-400 mt-3 text-sm max-w-2xl leading-relaxed">
                Receive quarterly construction market cost indices, civil infrastructure updates, and project handover reports directly from our senior engineering directors.
              </p>
            </div>

            <div className="lg:col-span-5">
              {submitted ? (
                <div className="rounded-xl border border-primary/40 bg-primary/10 p-4 text-center">
                  <div className="flex items-center justify-center gap-2 text-primary font-bold text-sm">
                    <CheckCircle2 className="size-5" />
                    <span>Subscribed Successfully</span>
                  </div>
                  <p className="mt-1 text-xs text-neutral-300">
                    You have been enrolled in Garitonne Construction&apos;s project and industry bulletin.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter corporate email address..."
                    className="flex-1 bg-neutral-900 border-neutral-700 text-white placeholder:text-neutral-500 text-sm focus:border-primary"
                  />
                  <Button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold hover:brightness-110 shrink-0"
                  >
                    Subscribe
                    <ArrowRight className="size-4" />
                  </Button>
                </form>
              )}
              <p className="mt-2 text-[11px] text-neutral-500">
                Strict corporate privacy. No spam. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>

        {/* ── MAIN COLUMNS ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-10 py-14 lg:py-16">
          {/* Column 1: Company Profile & Accreditations (Span 4) */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/construction.webp"
                alt="Garitonne Construction Logo"
                className="size-10 object-contain rounded-md bg-white/5 p-1"
              />
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-white leading-none">
                  GARITONNE
                </span>
                <span className="text-[11px] font-semibold text-primary uppercase tracking-wider mt-1">
                  Construction &amp; Civil Engineering
                </span>
              </div>
            </Link>

            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Garitonne Construction takes projects from concept design and detailed engineering through approvals, construction, and final handover — across residential, commercial, industrial, and civil infrastructure works.
            </p>

            {/* Accreditation Badges */}
            <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-neutral-300">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-900 px-2.5 py-1">
                <ShieldCheck className="size-3.5 text-primary" />
                Building Construction
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-900 px-2.5 py-1">
                <ShieldCheck className="size-3.5 text-primary" />
                Civil Engineering
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-900 px-2.5 py-1">
                <ShieldCheck className="size-3.5 text-primary" />
                Design to Handover
              </span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                  className="size-9 rounded-lg border border-neutral-800 bg-neutral-900 flex items-center justify-center text-neutral-400 hover:text-primary hover:border-primary/50 transition-colors"
                >
                  <link.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Construction Services (Span 2) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {serviceLinks.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 hover:text-primary transition-colors block"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Featured Projects (Span 2) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Case Studies
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {projectLinks.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 hover:text-primary transition-colors block"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Corporate & Compliance (Span 2) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Company & HSE
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {companyLinks.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 hover:text-primary transition-colors block"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Direct Site & Office Contacts (Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Headquarters
            </h3>
            <div className="space-y-3 text-xs text-neutral-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="size-4 shrink-0 text-primary mt-0.5" />
                <span>
                  Nairobi, Kenya
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-primary" />
                <a
                  href="tel:+254707290012"
                  className="hover:text-primary transition-colors"
                >
                  +254 707 290 012
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-primary" />
                <a
                  href="mailto:info@garitonneconstruction.co.ke"
                  className="hover:text-primary transition-colors truncate"
                >
                  info@garitonneconstruction.co.ke
                </a>
              </div>

              <div className="flex items-start gap-2.5 pt-2 border-t border-neutral-800">
                <Clock className="size-4 shrink-0 text-primary mt-0.5" />
                <div className="text-[11px] leading-tight">
                  <p className="font-medium text-neutral-300">Site Hours:</p>
                  <p className="text-neutral-400">Mon–Fri: 7:00 AM – 6:00 PM</p>
                  <p className="text-neutral-400">Sat: 8:00 AM – 1:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── BOTTOM BAR: LEGAL & COPYRIGHT ────────────────────────── */}
        <div className="border-t border-neutral-800 py-6 text-xs text-neutral-400">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-center sm:text-left">
              &copy; {currentYear} Garitonne Construction. All rights reserved. Concept Design → Approvals → Construction → Handover.
            </p>
            <nav className="flex flex-wrap justify-center sm:justify-end gap-x-6 gap-y-2 text-[11px]">
              <a href="/#about" className="hover:text-primary transition-colors">
                Environmental & NEMA Policy
              </a>
              <a href="/#about" className="hover:text-primary transition-colors">
                Occupational Safety (OSHA)
              </a>
              <a href="/#contact" className="hover:text-primary transition-colors">
                General Contract Conditions
              </a>
              <a href="/#contact" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
