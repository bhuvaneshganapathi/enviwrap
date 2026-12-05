import React, { useState } from 'react';
import { BrandWatermark } from './ui/BrandWatermark.js';
import {
  ArrowRight,
  Sprout,
  Recycle,
  Satellite,
  TrendingDown,
  Droplets,
  Layers,
  Award,
  CheckCircle2,
  MapPin,
  Mail,
  Phone,
  Linkedin,
  Instagram,
  Sparkles,
  FileText,
  Trophy,
  Compass,
  Menu,
  X,
  Send,
  Globe2
} from 'lucide-react';

interface CompanyLandingPageProps {
  onEnterMrvPlatform: () => void;
  onNavigateToLogin: () => void;
  onNavigateToFarmerSignup?: () => void;
}

export const CompanyLandingPage: React.FC<CompanyLandingPageProps> = ({
  onEnterMrvPlatform,
  onNavigateToLogin,
  onNavigateToFarmerSignup
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [partnerOrg, setPartnerOrg] = useState('');
  const [partnerEmail, setPartnerEmail] = useState('');
  const [partnerRole, setPartnerRole] = useState('Corporate Scope 3 Buyer');
  const [inquirySent, setInquirySent] = useState(false);

  const pillars = [
    {
      title: 'Nature-Based Soil Solutions',
      icon: Droplets,
      accent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      description:
        'Developing carbon-rich liquid formulations and soil regeneration granules from agricultural resources to support soil health and regenerative agriculture.'
    },
    {
      title: 'Agricultural Resource Valorisation',
      icon: Recycle,
      accent: 'bg-amber-50 text-amber-800 border-amber-200',
      description:
        'Converting agricultural residues and plant-derived resources into value-added products, reducing resource wastage and promoting circular utilisation.'
    },
    {
      title: 'Digital MRV & Climate Intelligence',
      icon: Satellite,
      accent: 'bg-sky-50 text-sky-700 border-sky-200',
      description:
        'Developing digital Monitoring, Reporting and Verification (MRV) solutions to track agricultural practices, monitor field-level changes and support transparent environmental impact assessment.'
    },
    {
      title: 'Agricultural Scope 3 Decarbonisation',
      icon: TrendingDown,
      accent: 'bg-teal-50 text-teal-700 border-teal-200',
      description:
        'Working towards connecting agricultural supply chains, regenerative practices and corporate climate goals through nature-based interventions and measurable outcomes.'
    }
  ];

  const impactSteps = [
    {
      num: '01',
      title: 'Resource Sourcing',
      description: 'Collecting agricultural residues and plant-derived resources.'
    },
    {
      num: '02',
      title: 'Resource Transformation',
      description: 'Processing and converting these resources into value-added soil solutions.'
    },
    {
      num: '03',
      title: 'Farmer Integration',
      description: 'Connecting farmers with nature-based soil solutions and regenerative agricultural practices.'
    },
    {
      num: '04',
      title: 'Digital Monitoring',
      description: 'Tracking farm-level activities and relevant environmental indicators through digital monitoring systems.'
    },
    {
      num: '05',
      title: 'Climate Impact',
      description: 'Building pathways for soil regeneration, agricultural emission reduction and corporate Scope 3 decarbonisation.'
    }
  ];

  const achievements = [
    {
      badge: 'Ministry of Environment, Forest & Climate Change',
      highlight: '₹1.5 Lakh Award',
      title: 'First Prize – Ideas4LiFE (MoEFCC, Govt. of India)',
      detail: 'Awarded ₹1.5 lakh under the “Say No to Single Use Plastics” theme.',
      icon: Trophy,
      tone: 'emerald'
    },
    {
      badge: 'IIT Madras NIRMAN • April 2026',
      highlight: '₹2 Lakh Seed Funding',
      title: 'Seed Funding Recipient – IIT Madras NIRMAN Pre-Incubation',
      detail: 'Receiving ₹2 lakh in seed funding to accelerate Enviwrap’s growth and commercialization.',
      icon: Sparkles,
      tone: 'amber'
    },
    {
      badge: 'Indian Patent Office',
      highlight: 'Patent Published',
      title: 'Eco-Friendly Straws Patent Publication',
      detail: 'Inventor of “A Method of Making Eco-Friendly Straws for Drinking Purpose Using Half Midrib,” published by the Indian Patent Office.',
      icon: FileText,
      tone: 'sky'
    },
    {
      badge: 'IIT Madras • October 2025',
      highlight: '₹1 Lakh Award',
      title: 'Top 10 Finalist – IIT Madras Ideas to Impact Challenge',
      detail: 'Selected among Top 10 Finalists in October 2025, receiving a ₹1 lakh cash award.',
      icon: Award,
      tone: 'emerald'
    },
    {
      badge: 'TNSCST • 2025',
      highlight: 'State Recognition',
      title: 'Best Innovator – National Science Day 2025',
      detail: 'Recognized by the Tamil Nadu State Council for Science and Technology (TNSCST).',
      icon: CheckCircle2,
      tone: 'teal'
    },
    {
      badge: 'EO Coimbatore • 2024–25',
      highlight: 'Chapter Finalist',
      title: 'Global Student Entrepreneur Awards (GSEA) 2024–25',
      detail: 'Represented Enviwrap as Chapter Finalist at the EO Coimbatore Chapter Finale.',
      icon: Globe2,
      tone: 'amber'
    },
    {
      badge: 'IIT Madras • April 2025',
      highlight: '₹50,000 Grant',
      title: 'Grant Recipient – IIT Madras Ideas to Impact Challenge',
      detail: 'Awarded a ₹50,000 project development grant in April 2025.',
      icon: Sprout,
      tone: 'emerald'
    },
    {
      badge: 'Kerala State Hackathon',
      highlight: '₹20,000 Award',
      title: 'Runner-Up – HackArthithon',
      detail: 'Secured Runner-Up in a 24-hour state-level hackathon in Kerala, receiving a ₹20,000 cash award.',
      icon: Award,
      tone: 'sky'
    }
  ];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerOrg.trim() || !partnerEmail.trim()) return;
    setInquirySent(true);
    setTimeout(() => {
      setPartnerOrg('');
      setPartnerEmail('');
    }, 300);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-500 selection:text-white antialiased relative overflow-x-clip">
      {/* Subtle ENVIWRAP Logo Watermark Layer */}
      <BrandWatermark />

      {/* Soft Light Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-[650px] h-[360px] bg-gradient-to-tr from-emerald-100/70 via-teal-50/50 to-amber-50/40 blur-[130px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-1/2 right-0 w-[520px] h-[420px] bg-gradient-to-bl from-emerald-100/40 to-teal-50/30 blur-[140px] rounded-full pointer-events-none z-0" />

      {/* Top Ribbon */}
      <div className="hidden md:block relative z-10 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-8 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="font-semibold text-slate-700">ENVIWRAP</span>
            <span className="text-slate-300">&bull;</span>
            <span>Nature-Based Carbon Solutions &bull; Coimbatore, Tamil Nadu</span>
          </div>
          <div className="flex items-center gap-4 whitespace-nowrap font-medium">
            <button
              type="button"
              onClick={onEnterMrvPlatform}
              className="text-emerald-700 hover:text-emerald-800 font-semibold transition-colors cursor-pointer"
            >
              Launch Digital MRV Platform &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Floating Header Matching Main Header Style */}
      <header className="sticky top-3 z-[60] px-3 sm:px-6 pt-3">
        <div className="relative z-[60] max-w-7xl mx-auto h-16 px-4 sm:px-5 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)] flex items-center justify-between gap-4">
          <a
            href="#"
            onClick={e => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
          >
            <img
              src="/images/enviwrap-logo.png"
              alt="ENVIWRAP"
              className="h-10 w-10 rounded-xl object-contain bg-white p-0.5 border border-slate-200/80 shadow-2xs group-hover:scale-105 transition-transform shrink-0"
            />
            <div className="flex items-center gap-2">
              <span className="font-black text-base sm:text-lg tracking-tight text-slate-900">
                ENVIWRAP
              </span>
              <span className="hidden xl:inline-block h-4 w-px bg-slate-200" />
              <span className="hidden xl:inline-block text-[11px] font-semibold text-slate-500">
                Nature-Based Carbon Solutions
              </span>
            </div>
          </a>

          <nav
            aria-label="Company sections"
            className="hidden lg:flex items-center gap-0.5 bg-slate-100/80 border border-slate-200/70 rounded-full p-1 text-xs font-semibold text-slate-600 whitespace-nowrap shrink-0"
          >
            <a href="#about" className="whitespace-nowrap px-3.5 py-1.5 rounded-full hover:text-slate-950 hover:bg-white transition-all">
              About
            </a>
            <a href="#what-we-do" className="whitespace-nowrap px-3.5 py-1.5 rounded-full hover:text-slate-950 hover:bg-white transition-all">
              What We Do
            </a>
            <a href="#solutions" className="whitespace-nowrap px-3.5 py-1.5 rounded-full hover:text-slate-950 hover:bg-white transition-all">
              Solutions
            </a>
            <a href="#impact" className="whitespace-nowrap px-3.5 py-1.5 rounded-full hover:text-slate-950 hover:bg-white transition-all">
              Impact
            </a>
            <a href="#achievements" className="whitespace-nowrap px-3.5 py-1.5 rounded-full hover:text-slate-950 hover:bg-white transition-all">
              Achievements
            </a>
            <a href="#connect" className="whitespace-nowrap px-3.5 py-1.5 rounded-full hover:text-slate-950 hover:bg-white transition-all">
              Connect
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
            <button
              type="button"
              onClick={onEnterMrvPlatform}
              className="whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/20 transition-all inline-flex items-center gap-1.5 cursor-pointer group"
            >
              <span>Digital MRV Site</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={onNavigateToLogin}
              className="hidden sm:inline-flex whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
            >
              Sign In
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              aria-label="Toggle navigation"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden relative z-[70] max-w-7xl mx-auto mt-2 rounded-2xl bg-white border border-slate-200 px-4 py-4 space-y-2 shadow-xl">
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50">
              About Enviwrap
            </a>
            <a href="#what-we-do" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50">
              What We Do
            </a>
            <a href="#solutions" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50">
              Our Solutions
            </a>
            <a href="#impact" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50">
              How We Create Impact
            </a>
            <a href="#achievements" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50">
              Major Achievements
            </a>
            <a href="#connect" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50">
              Let&apos;s Connect
            </a>
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onEnterMrvPlatform();
                }}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-emerald-600 text-white flex items-center justify-center gap-1.5"
              >
                <span>Open Digital MRV Platform</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onNavigateToLogin();
                }}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-slate-50 text-slate-700 border border-slate-200"
              >
                Sign In to Workspace
              </button>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/90 shadow-[0_16px_50px_rgba(15,23,42,0.06)] p-7 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>ENVIWRAP &bull; Nature-Based Carbon Solutions</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-slate-900 tracking-tight leading-[1.1]">
              Putting Carbon Back{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                Where It Belongs.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Transforming agricultural resources into carbon-rich solutions for soil regeneration and climate action.
            </p>

            {/* Primary CTA Cluster */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onEnterMrvPlatform}
                className="px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 transition-all inline-flex items-center gap-2 cursor-pointer group"
              >
                <span>Enter Digital MRV Site</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <a
                href="#solutions"
                className="px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors inline-flex items-center gap-2"
              >
                <span>Explore Our Solutions</span>
              </a>

              <a
                href="#connect"
                className="px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-bold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-colors inline-flex items-center gap-2"
              >
                <span>Partner With Us</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-[11px] font-semibold text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                IIT Madras NIRMAN Seed Funded
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                MoEFCC Ideas4LiFE Winner
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Indian Patent Published
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-gradient-to-br from-emerald-50/70 via-white to-amber-50/50 border border-slate-200/80 p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/70 pb-4">
                <img
                  src="/images/enviwrap-logo.png"
                  alt="ENVIWRAP Brand Emblem"
                  className="h-16 w-auto object-contain"
                />
                <div className="text-right">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                    Circular Climate Tech
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-0.5">
                    Coimbatore, India
                  </div>
                </div>
              </div>

              <img
                src="/images/soil-carbon-hero.jpg"
                alt="Regenerative Agriculture and Soil Carbon Intelligence"
                className="w-full rounded-2xl object-cover aspect-[16/10] border border-emerald-100"
              />

              <button
                type="button"
                onClick={onEnterMrvPlatform}
                className="w-full py-3 px-4 rounded-xl bg-white hover:bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold transition-colors flex items-center justify-between cursor-pointer group"
              >
                <span className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-emerald-600" />
                  Open ENVIWRAP Digital MRV &amp; Scope 3 Platform
                </span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 1. ABOUT ENVIWRAP */}
      <section id="about" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-8">
        <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/90 p-7 sm:p-10 shadow-xs space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                01 &bull; About Enviwrap
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Connecting Agriculture, Soil Regeneration &amp; Measurable Decarbonisation
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Enviwrap is an Agri-Climate Technology venture transforming agricultural waste and plant-derived resources into innovative, carbon-rich solutions for soil regeneration and climate action.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We develop nature-based soil solutions and digital monitoring systems that connect agricultural resource utilisation, regenerative farming practices and corporate decarbonisation goals.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                By bringing together farmers, agricultural value chains and businesses, Enviwrap aims to create a circular ecosystem that supports healthier soils, resource efficiency and measurable environmental impact.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                  Our Mission
                </div>
                <p className="text-sm font-medium text-slate-800 leading-relaxed">
                  To transform underutilised natural and agricultural resources into innovative, scalable carbon solutions that drive resource efficiency, environmental restoration and climate action.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
                  Our Vision
                </div>
                <p className="text-sm font-medium text-slate-800 leading-relaxed">
                  To create a regenerative, low-carbon future where resources are valued, ecosystems are restored and technology accelerates a sustainable planet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE DO */}
      <section id="what-we-do" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            What We Do
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Integrated Science, Circular Resources &amp; Digital Climate Intelligence
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white/90 backdrop-blur-md rounded-3xl p-7 border border-slate-200/90 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all space-y-4"
              >
                <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${item.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. OUR SOLUTIONS */}
      <section id="solutions" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            Our Solutions
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Field Formulations Backed by Verifiable Digital Infrastructure
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Solution 1: Carbon-Rich Liquid Solutions */}
          <div className="bg-white/95 rounded-3xl p-8 border border-slate-200/90 shadow-xs flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center">
                  <Droplets className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                  Soil Formulation
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900">Carbon-Rich Liquid Solutions</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Resource-derived liquid formulations developed for soil application and agricultural use. Designed to enrich organic matter, revitalize farmland vitality, and turn agricultural biomass streams into scalable regenerative inputs.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href="#connect"
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 transition-colors inline-flex items-center gap-1.5"
              >
                <span>Request Product &amp; Pilot Info</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Solution 2: Digital MRV Platform (Direct Gateway to Earlier Site) */}
          <div className="bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/70 rounded-3xl p-8 border border-emerald-200 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-sm shadow-emerald-600/20">
                  <Layers className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                  Live Software Platform
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900">Digital MRV Platform</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                A digital framework for agricultural data collection, field monitoring and impact tracking — unifying Tamil Nadu Patta-Chitta GIS, Sentinel-2 satellite telemetry, soil organic carbon testing, and Scope 3 verification.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onEnterMrvPlatform}
                className="px-6 py-3 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/20 transition-all inline-flex items-center gap-2 cursor-pointer group"
              >
                <span>Launch Digital MRV Platform</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              {onNavigateToFarmerSignup && (
                <button
                  type="button"
                  onClick={onNavigateToFarmerSignup}
                  className="px-4 py-3 rounded-xl text-xs font-bold bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 transition-colors cursor-pointer"
                >
                  Enroll Farmer
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW WE CREATE IMPACT */}
      <section id="impact" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/90 p-7 sm:p-10 shadow-xs space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              How We Create Impact
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Five-Stage Circular Soil &amp; Climate Value Chain
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {impactSteps.map(step => (
              <div
                key={step.num}
                className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-emerald-300 hover:bg-emerald-50/30 transition-all space-y-2.5"
              >
                <div className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-mono text-xs font-bold">
                  {step.num}
                </div>
                <h3 className="text-sm font-extrabold text-slate-900">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MAJOR ACHIEVEMENTS */}
      <section id="achievements" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
            Recognitions, Patents &amp; Grants
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Major Achievements
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Recognized by national ministries, premier academic incubators, patent authorities, and entrepreneurial ecosystems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((item, idx) => {
            const Icon = item.icon;
            const toneBadge =
              item.tone === 'amber'
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : item.tone === 'sky'
                ? 'bg-sky-50 text-sky-800 border-sky-200'
                : item.tone === 'teal'
                ? 'bg-teal-50 text-teal-800 border-teal-200'
                : 'bg-emerald-50 text-emerald-800 border-emerald-200';
            return (
              <div
                key={idx}
                className="bg-white/95 rounded-2xl p-5 border border-slate-200/90 shadow-2xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between space-y-3"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${toneBadge}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${toneBadge}`}>
                      {item.highlight}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
                <div className="pt-2 border-t border-slate-100 text-[10px] font-semibold text-slate-400 uppercase tracking-wide">
                  {item.badge}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. OUR COMMITMENT */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 py-10">
        <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 text-white rounded-3xl p-8 sm:p-12 shadow-xl text-center space-y-5">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/20 text-emerald-50 text-xs font-bold uppercase tracking-wider">
            Our Commitment
          </span>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            Nature&apos;s Resources. Climate&apos;s Solutions.
          </h2>
          <p className="text-sm sm:text-base text-emerald-50 max-w-2xl mx-auto leading-relaxed">
            We believe climate action begins with the resources around us. By connecting agriculture, technology and climate solutions, Enviwrap is working towards a future where agricultural resources create value, soils regain their vitality and sustainability becomes measurable.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onEnterMrvPlatform}
              className="px-7 py-3.5 rounded-2xl text-sm font-bold bg-white hover:bg-emerald-50 text-emerald-900 shadow-lg transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Open ENVIWRAP Digital MRV Site</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. LET'S CONNECT */}
      <section id="connect" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="bg-white/95 rounded-3xl border border-slate-200/90 p-7 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              Let&apos;s Connect
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Be Part of the Change.
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Whether you are a farmer, corporate, institution, investor or sustainability partner, let&apos;s work together to create meaningful environmental impact.
            </p>

            <div className="space-y-3 pt-2 text-xs">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Location</span>
                  <span className="font-bold text-slate-900">Coimbatore, Tamil Nadu, India</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Email</span>
                  <span className="font-bold text-slate-900">contact@enviwrap.com</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Phone</span>
                  <span className="font-bold text-slate-900">+91 (Coimbatore Desk)</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 text-slate-700 hover:text-emerald-800 font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-emerald-600" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 text-slate-700 hover:text-emerald-800 font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Partner Inquiry Card */}
          <div className="lg:col-span-6 bg-slate-50/80 rounded-2xl border border-slate-200/80 p-6 sm:p-7 space-y-4">
            <h3 className="text-base font-extrabold text-slate-900">Partner With ENVIWRAP</h3>
            {inquirySent ? (
              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-3">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Partnership Inquiry Recorded</span>
                </div>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  Thank you for connecting with ENVIWRAP. You can also explore our live Digital MRV Platform right now.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onEnterMrvPlatform}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <span>Explore Digital MRV Site</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setInquirySent(false)}
                    className="px-4 py-2 rounded-xl bg-white text-slate-700 border border-slate-200 text-xs font-semibold cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Name / Organization
                  </label>
                  <input
                    type="text"
                    required
                    value={partnerOrg}
                    onChange={e => setPartnerOrg(e.target.value)}
                    placeholder="Farmer / FPO / Corporate / Institution"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={partnerEmail}
                    onChange={e => setPartnerEmail(e.target.value)}
                    placeholder="partner@organization.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Interest Area
                  </label>
                  <select
                    value={partnerRole}
                    onChange={e => setPartnerRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    <option>Corporate Scope 3 Buyer</option>
                    <option>Carbon-Rich Liquid Soil Solutions Pilot</option>
                    <option>Farmer / FPO Enrollment</option>
                    <option>Research / Investor / Institution</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Partnership Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200/80 bg-white/80 backdrop-blur-md py-10 px-4 sm:px-8 max-w-7xl mx-auto text-xs text-slate-500">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/enviwrap-logo.png"
              alt="ENVIWRAP"
              className="h-8 w-8 rounded-lg object-contain bg-white p-0.5 border border-slate-200/80"
            />
            <div>
              <span className="font-extrabold text-slate-900">ENVIWRAP</span>
              <span className="text-slate-400 ml-2">&bull; Nature-Based Carbon Solutions.</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold">
            <a href="#about" className="hover:text-emerald-700">About</a>
            <a href="#what-we-do" className="hover:text-emerald-700">What We Do</a>
            <a href="#solutions" className="hover:text-emerald-700">Solutions</a>
            <a href="#achievements" className="hover:text-emerald-700">Achievements</a>
            <button
              type="button"
              onClick={onEnterMrvPlatform}
              className="text-emerald-700 hover:text-emerald-800 font-bold cursor-pointer"
            >
              Digital MRV Platform &rarr;
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
