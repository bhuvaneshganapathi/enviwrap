import React, { useEffect, useRef, useState } from 'react';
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
  Globe2,
  ChevronLeft,
  ChevronRight,
  Target,
  Leaf,
  Calendar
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

  // Active Impact stage tracked smoothly via scroll / click
  const [activeImpactIndex, setActiveImpactIndex] = useState<number>(0);
  const impactStepRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Horizontal scrollable timeline ref for Achievements
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [activeAchievementIndex, setActiveAchievementIndex] = useState<number>(0);

  const pillars = [
    {
      num: '01',
      title: 'Nature-Based Soil Solutions',
      icon: Droplets,
      accent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      bar: 'from-emerald-500 to-teal-500',
      description:
        'Developing carbon-rich liquid formulations and soil regeneration granules from agricultural resources to support soil health and regenerative agriculture.'
    },
    {
      num: '02',
      title: 'Agricultural Resource Valorisation',
      icon: Recycle,
      accent: 'bg-amber-50 text-amber-800 border-amber-200',
      bar: 'from-amber-500 to-orange-400',
      description:
        'Converting agricultural residues and plant-derived resources into value-added products, reducing resource wastage and promoting circular utilisation.'
    },
    {
      num: '03',
      title: 'Digital MRV & Climate Intelligence',
      icon: Satellite,
      accent: 'bg-sky-50 text-sky-700 border-sky-200',
      bar: 'from-sky-500 to-cyan-500',
      description:
        'Developing digital Monitoring, Reporting and Verification (MRV) solutions to track agricultural practices, monitor field-level changes and support transparent environmental impact assessment.'
    },
    {
      num: '04',
      title: 'Agricultural Scope 3 Decarbonisation',
      icon: TrendingDown,
      accent: 'bg-teal-50 text-teal-700 border-teal-200',
      bar: 'from-teal-500 to-emerald-500',
      description:
        'Working towards connecting agricultural supply chains, regenerative practices and corporate climate goals through nature-based interventions and measurable outcomes.'
    }
  ];

  const sdgCatalog: Record<
    string,
    { code: string; name: string; colorClass: string; dotClass: string; summary: string }
  > = {
    SDG2: {
      code: 'SDG 2',
      name: 'Zero Hunger',
      colorClass: 'bg-amber-50 text-amber-900 border-amber-200',
      dotClass: 'bg-amber-500',
      summary: 'Soil vitality & resilient smallholder crop productivity'
    },
    SDG9: {
      code: 'SDG 9',
      name: 'Industry, Innovation & Infrastructure',
      colorClass: 'bg-orange-50 text-orange-900 border-orange-200',
      dotClass: 'bg-orange-500',
      summary: 'Clean biomass processing & digital MRV architecture'
    },
    SDG12: {
      code: 'SDG 12',
      name: 'Responsible Consumption & Production',
      colorClass: 'bg-yellow-50 text-yellow-900 border-yellow-200',
      dotClass: 'bg-yellow-600',
      summary: 'Circular agri-waste valorisation & zero residue burning'
    },
    SDG13: {
      code: 'SDG 13',
      name: 'Climate Action',
      colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200',
      dotClass: 'bg-emerald-600',
      summary: 'Measurable Scope 3 abatement & verifiable GHG insetting'
    },
    SDG15: {
      code: 'SDG 15',
      name: 'Life on Land',
      colorClass: 'bg-teal-50 text-teal-900 border-teal-200',
      dotClass: 'bg-teal-600',
      summary: 'Regenerating degraded soils & terrestrial organic carbon'
    }
  };

  const impactSteps = [
    {
      num: '01',
      title: 'Resource Sourcing',
      subtitle: 'Circular Residue Capture',
      description: 'Collecting agricultural residues and plant-derived resources directly from smallholder farming clusters.',
      sdgs: ['SDG12', 'SDG15'],
      metric: 'Zero Residue Waste'
    },
    {
      num: '02',
      title: 'Resource Transformation',
      subtitle: 'Carbon-Rich Formulation Engineering',
      description: 'Processing and converting these agricultural resources into value-added carbon-rich liquid and granular soil solutions.',
      sdgs: ['SDG9', 'SDG12'],
      metric: 'Circular Bio-Conversion'
    },
    {
      num: '03',
      title: 'Farmer Integration',
      subtitle: 'Regenerative Field Adoption',
      description: 'Connecting farmers with nature-based soil solutions and regenerative agricultural practices to boost yield and soil organic matter.',
      sdgs: ['SDG2', 'SDG15'],
      metric: 'Smallholder Centric'
    },
    {
      num: '04',
      title: 'Digital Monitoring',
      subtitle: 'Satellite, Soil Chemistry & MRV',
      description: 'Tracking farm-level activities and relevant environmental indicators through ENVIWRAP Digital MRV monitoring systems.',
      sdgs: ['SDG9', 'SDG13'],
      metric: 'Audit-Grade Telemetry'
    },
    {
      num: '05',
      title: 'Climate Impact',
      subtitle: 'Verifiable Scope 3 Outcomes',
      description: 'Building pathways for soil regeneration, agricultural emission reduction and corporate Scope 3 decarbonisation.',
      sdgs: ['SDG13', 'SDG15', 'SDG2'],
      metric: 'ISO 14064-2 & VM0042'
    }
  ];

  // Chronological Achievement Timeline
  const achievements = [
    {
      date: '2024 – 2025',
      category: 'Entrepreneurship',
      highlight: 'Chapter Finalist',
      title: 'Global Student Entrepreneur Awards (GSEA) 2024–25',
      detail: 'Representing Enviwrap at the EO Coimbatore Chapter Finale.',
      org: 'Entrepreneurs’ Organization (EO) Coimbatore',
      icon: Globe2,
      tone: 'amber'
    },
    {
      date: 'Feb 2025',
      category: 'State Science Honor',
      highlight: 'Best Innovator',
      title: 'Best Innovator – National Science Day 2025',
      detail: 'Recognized by the Tamil Nadu State Council for Science and Technology (TNSCST).',
      org: 'TNSCST • Government of Tamil Nadu',
      icon: CheckCircle2,
      tone: 'teal'
    },
    {
      date: '2025',
      category: 'National Award',
      highlight: 'First Prize • ₹1.5 Lakh',
      title: 'First Prize – Ideas4LiFE (MoEFCC, Govt. of India)',
      detail: 'Ministry of Environment, Forest and Climate Change — Awarded ₹1.5 lakh under the “Say No to Single Use Plastics” theme.',
      org: 'MoEFCC • Government of India',
      icon: Trophy,
      tone: 'emerald'
    },
    {
      date: '2025',
      category: 'Intellectual Property',
      highlight: 'Patent Published',
      title: 'Patent Publication – Half Midrib Eco-Friendly Straws',
      detail: 'Inventor of “A Method of Making Eco-Friendly Straws for Drinking Purpose Using Half Midrib,” published by the Indian Patent Office.',
      org: 'Indian Patent Office',
      icon: FileText,
      tone: 'sky'
    },
    {
      date: '2025',
      category: 'Innovation Sprint',
      highlight: 'Runner-Up • ₹20,000',
      title: 'Runner-Up – HackArthithon (Kerala)',
      detail: 'Secured Runner-Up in a 24-hour state-level hackathon in Kerala, receiving a ₹20,000 cash award.',
      org: 'Kerala State Level Hackathon',
      icon: Award,
      tone: 'sky'
    },
    {
      date: 'Apr 2025',
      category: 'Incubation Grant',
      highlight: '₹50,000 Grant',
      title: 'Grant Recipient – IIT Madras Ideas to Impact Challenge',
      detail: 'Receiving a ₹50,000 project development grant to advance prototype & validation.',
      org: 'IIT Madras • Ideas to Impact',
      icon: Sprout,
      tone: 'emerald'
    },
    {
      date: 'Oct 2025',
      category: 'National Challenge',
      highlight: 'Top 10 • ₹1 Lakh',
      title: 'Top 10 Finalist – IIT Madras Ideas to Impact Challenge',
      detail: 'Selected among Top 10 Finalists in October 2025, receiving a ₹1 lakh cash award.',
      org: 'IIT Madras • Ideas to Impact',
      icon: Trophy,
      tone: 'emerald'
    },
    {
      date: 'Apr 2026',
      category: 'Seed Funding',
      highlight: '₹2 Lakh Seed Funding',
      title: 'Seed Funding Recipient – IIT Madras NIRMAN Pre-Incubation',
      detail: 'Receiving ₹2 lakh in seed funding to accelerate Enviwrap’s growth and commercialization.',
      org: 'IIT Madras NIRMAN',
      icon: Sparkles,
      tone: 'amber'
    }
  ];

  // Observe visible step on scroll for How We Create Impact section
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.stepIndex);
            if (!isNaN(idx)) {
              setActiveImpactIndex(idx);
            }
          }
        });
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: 0.25 }
    );

    impactStepRefs.current.forEach(el => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTimelineToIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(achievements.length - 1, idx));
    setActiveAchievementIndex(clamped);
    const container = timelineRef.current;
    if (container && container.children[clamped]) {
      (container.children[clamped] as HTMLElement).scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest'
      });
    }
  };

  const scrollTimelineByOffset = (dir: 'LEFT' | 'RIGHT') => {
    const next = dir === 'LEFT' ? activeAchievementIndex - 1 : activeAchievementIndex + 1;
    scrollTimelineToIndex(next);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerOrg.trim() || !partnerEmail.trim()) return;
    setInquirySent(true);
    setTimeout(() => {
      setPartnerOrg('');
      setPartnerEmail('');
    }, 300);
  };

  const activeImpactStep = impactSteps[activeImpactIndex] || impactSteps[0];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-500 selection:text-white antialiased relative overflow-x-clip">
      {/* Low-Visibility Brand Watermark Backdrop */}
      <BrandWatermark />

      {/* Soft Editorial Mesh Accent Orbs */}
      <div className="absolute -top-20 left-1/4 w-[680px] h-[420px] bg-gradient-to-tr from-emerald-100/75 via-teal-50/60 to-amber-50/45 blur-[130px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-[42%] right-0 w-[560px] h-[420px] bg-gradient-to-bl from-emerald-100/45 to-amber-50/40 blur-[140px] rounded-full pointer-events-none z-0" />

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

      {/* Unified Floating SaaS Header */}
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
            aria-label="Company navigation"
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
              SDG Impact
            </a>
            <a href="#achievements" className="whitespace-nowrap px-3.5 py-1.5 rounded-full hover:text-slate-950 hover:bg-white transition-all">
              Timeline
            </a>
            <a href="#connect" className="whitespace-nowrap px-3.5 py-1.5 rounded-full hover:text-slate-950 hover:bg-white transition-all">
              Connect
            </a>
          </nav>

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

        {/* Mobile Menu Drawer */}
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
              Impact &amp; SDG Alignment
            </a>
            <a href="#achievements" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50">
              Achievements Timeline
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

      {/* UNIQUE EDITORIAL ARCHITECTURAL HERO SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-20 sm:pt-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Monumental Editorial Pitch */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/95 border border-emerald-200/90 shadow-2xs text-xs font-bold text-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>ENVIWRAP &bull; Nature-Based Carbon Solutions</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl lg:text-[62px] font-black text-slate-900 tracking-tight leading-[1.06]">
                Putting Carbon Back{' '}
                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700">
                  Where It Belongs.
                  <svg
                    viewBox="0 0 320 14"
                    fill="none"
                    className="absolute -bottom-2 left-0 w-full h-3 text-emerald-500/45"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M3 10C90 3 210 2 317 9"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-xl font-normal pt-2">
                Transforming agricultural resources into carbon-rich solutions for soil regeneration and climate action.
              </p>
            </div>

            {/* Distinct Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onEnterMrvPlatform}
                className="px-7 py-4 rounded-2xl text-xs sm:text-sm font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-600/25 transition-all inline-flex items-center gap-2.5 cursor-pointer group hover:-translate-y-0.5"
              >
                <Compass className="w-4 h-4" />
                <span>Enter Digital MRV Site</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="#solutions"
                className="px-6 py-4 rounded-2xl text-xs sm:text-sm font-bold bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-xs transition-all inline-flex items-center gap-2 hover:-translate-y-0.5"
              >
                <span>Explore Our Solutions</span>
              </a>

              <a
                href="#connect"
                className="px-6 py-4 rounded-2xl text-xs sm:text-sm font-bold bg-amber-50/90 hover:bg-amber-100 text-amber-900 border border-amber-200 shadow-xs transition-all inline-flex items-center gap-2 hover:-translate-y-0.5"
              >
                <span>Partner With Us</span>
              </a>
            </div>

            {/* Clean Credibility Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-200/80">
              <div className="bg-white/85 rounded-2xl p-3 border border-slate-200/80">
                <div className="text-xs font-black text-emerald-700">₹2 Lakh Seed</div>
                <div className="text-[11px] text-slate-500 mt-0.5">IIT Madras NIRMAN</div>
              </div>
              <div className="bg-white/85 rounded-2xl p-3 border border-slate-200/80">
                <div className="text-xs font-black text-emerald-700">1st Prize</div>
                <div className="text-[11px] text-slate-500 mt-0.5">MoEFCC Ideas4LiFE</div>
              </div>
              <div className="bg-white/85 rounded-2xl p-3 border border-slate-200/80">
                <div className="text-xs font-black text-sky-700">Patent Filed</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Indian Patent Office</div>
              </div>
              <div className="bg-white/85 rounded-2xl p-3 border border-slate-200/80">
                <div className="text-xs font-black text-amber-800">5 UN SDGs</div>
                <div className="text-[11px] text-slate-500 mt-0.5">2 &bull; 9 &bull; 12 &bull; 13 &bull; 15</div>
              </div>
            </div>
          </div>

          {/* Right Layered Orbital Botanical Showcase */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-6">
            {/* Concentric Light Orbital Rings */}
            <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-dashed border-emerald-300/60" />
              <div className="absolute inset-6 rounded-full border border-teal-200/70 bg-gradient-to-br from-emerald-50/50 via-white/40 to-amber-50/40" />

              {/* Core Visual Showcase Circle */}
              <div className="relative w-[78%] aspect-square rounded-[2.2rem] bg-white p-2.5 shadow-[0_24px_60px_rgba(16,185,129,0.14)] border border-emerald-200/90 overflow-hidden rotate-1 hover:rotate-0 transition-transform duration-500">
                <img
                  src="/images/soil-carbon-hero.jpg"
                  alt="ENVIWRAP Soil Carbon and Precision Regeneration"
                  className="w-full h-full object-cover rounded-[1.75rem]"
                />
              </div>

              {/* Floating Top-Left Brand Lockup Pill */}
              <div className="absolute top-2 -left-2 sm:left-0 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl px-3.5 py-2.5 shadow-lg flex items-center gap-2.5">
                <img
                  src="/images/enviwrap-logo.png"
                  alt="ENVIWRAP Logo"
                  className="h-9 w-9 rounded-lg object-contain bg-white"
                />
                <div>
                  <div className="text-xs font-black text-slate-900">ENVIWRAP</div>
                  <div className="text-[10px] font-semibold text-emerald-700">Circular Agri-Climate Tech</div>
                </div>
              </div>

              {/* Floating Top-Right Soil Innovation Pill */}
              <div className="hidden sm:flex absolute top-10 -right-3 bg-white/95 backdrop-blur-md border border-amber-200 rounded-2xl px-3.5 py-2 shadow-lg items-center gap-2">
                <div className="w-7 h-7 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                  <Droplets className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-900">Carbon-Rich Liquids</div>
                  <div className="text-[10px] text-slate-500">Soil Vitality &amp; Regeneration</div>
                </div>
              </div>

              {/* Floating Bottom-Right Interactive Platform Gateway Card */}
              <button
                type="button"
                onClick={onEnterMrvPlatform}
                className="absolute bottom-2 right-0 sm:-right-2 bg-white/95 hover:bg-emerald-50 backdrop-blur-md border border-emerald-300 rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3 cursor-pointer transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <Satellite className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-extrabold text-slate-900 group-hover:text-emerald-800">
                    Digital MRV Platform
                  </div>
                  <div className="text-[10px] font-semibold text-emerald-700 flex items-center gap-1">
                    <span>Explore Earlier Build</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 1. REDESIGNED EDITORIAL ABOUT SECTION */}
      <section id="about" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-14 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Editorial Manifesto & Story (7 cols) */}
          <div className="lg:col-span-7 bg-white/95 backdrop-blur-md rounded-3xl border border-slate-200/90 p-8 sm:p-10 shadow-xs flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <Leaf className="w-3.5 h-3.5" />
                  01 &bull; About Enviwrap
                </span>
                <span className="text-xs font-semibold text-slate-400">Coimbatore, Tamil Nadu</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug">
                Transforming agricultural waste and plant-derived resources into measurable climate value.
              </h2>

              <blockquote className="pl-5 border-l-4 border-emerald-500 py-1 text-base sm:text-lg font-semibold text-emerald-900 bg-emerald-50/40 rounded-r-2xl pr-4">
                “By bringing together farmers, agricultural value chains and businesses, Enviwrap creates a circular ecosystem that supports healthier soils, resource efficiency and measurable environmental impact.”
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 text-sm text-slate-600 leading-relaxed">
                <p>
                  Enviwrap is an Agri-Climate Technology venture transforming agricultural waste and plant-derived resources into innovative, carbon-rich solutions for soil regeneration and climate action.
                </p>
                <p>
                  We develop nature-based soil solutions and digital monitoring systems that connect agricultural resource utilisation, regenerative farming practices and corporate decarbonisation goals.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100 text-center sm:text-left">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
                <div className="text-xs font-black text-slate-900">Healthier Soils</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Nature-based carbon inputs</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
                <div className="text-xs font-black text-slate-900">Circularity</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Zero residue wastage</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
                <div className="text-xs font-black text-slate-900">Verifiable MRV</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Corporate Scope 3 link</div>
              </div>
            </div>
          </div>

          {/* Stacked Mission & Vision Architectural Cards (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Mission */}
            <div className="flex-1 bg-white/95 rounded-3xl border border-emerald-200/90 p-7 sm:p-8 shadow-xs relative overflow-hidden flex flex-col justify-between space-y-4">
              <div className="h-1.5 w-20 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" />
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-700">
                    Our Mission
                  </span>
                  <span className="font-mono text-xs font-bold text-emerald-600/70">M—01</span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">Scalable Circular Carbon Innovation</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To transform underutilised natural and agricultural resources into innovative, scalable carbon solutions that drive resource efficiency, environmental restoration and climate action.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="flex-1 bg-white/95 rounded-3xl border border-amber-200/90 p-7 sm:p-8 shadow-xs relative overflow-hidden flex flex-col justify-between space-y-4">
              <div className="h-1.5 w-20 rounded-full bg-gradient-to-r from-amber-500 to-orange-400" />
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-800">
                    Our Vision
                  </span>
                  <span className="font-mono text-xs font-bold text-amber-700/70">V—02</span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">Regenerative Low-Carbon Ecosystems</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To create a regenerative, low-carbon future where resources are valued, ecosystems are restored and technology accelerates a sustainable planet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE DO */}
      <section id="what-we-do" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-14 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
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
                className="bg-white/95 backdrop-blur-md rounded-3xl p-7 border border-slate-200/90 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all space-y-4 relative overflow-hidden"
              >
                <div className={`h-1 w-full bg-gradient-to-r ${item.bar} rounded-full`} />
                <div className="flex items-center justify-between pt-1">
                  <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${item.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-300">{item.num}</span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. OUR SOLUTIONS */}
      <section id="solutions" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-14 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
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

          {/* Solution 2: Digital MRV Platform */}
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

      {/* 4. HOW WE CREATE IMPACT — INTERACTIVE STICKY SCROLL-DOWN + UN SDG ALIGNMENT */}
      <section id="impact" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky SDG & Live Stage Inspector */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="bg-white/95 backdrop-blur-md rounded-3xl border border-slate-200/90 p-7 shadow-sm space-y-5">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <Target className="w-3.5 h-3.5" />
                  How We Create Impact &bull; UN SDGs
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Scroll Through Our Circular Value Chain
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Every step connects agricultural residue valorisation directly to verifiable Sustainable Development Goals.
                </p>
              </div>

              {/* Active Scroll Stage Summary */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50/90 to-teal-50/60 border border-emerald-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                    Active Stage in View
                  </span>
                  <span className="font-mono text-xs font-black text-emerald-800 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Step {activeImpactStep.num} / 05
                  </span>
                </div>
                <div className="text-base font-black text-slate-900">
                  {activeImpactStep.title} — <span className="text-emerald-700">{activeImpactStep.subtitle}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeImpactStep.sdgs.map(key => {
                    const sdg = sdgCatalog[key];
                    return (
                      <span
                        key={key}
                        className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border ${sdg.colorClass}`}
                      >
                        <span className={`w-2 h-2 rounded-full ${sdg.dotClass}`} />
                        {sdg.code}: {sdg.name}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* All 5 Matched UN SDGs Legend */}
              <div className="space-y-2.5 pt-1">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  UN Sustainable Development Goals Aligned
                </div>
                <div className="space-y-2">
                  {Object.entries(sdgCatalog).map(([key, sdg]) => {
                    const isHighlighted = activeImpactStep.sdgs.includes(key);
                    return (
                      <div
                        key={key}
                        className={`p-2.5 rounded-xl border transition-all flex items-start gap-2.5 text-xs ${
                          isHighlighted
                            ? 'bg-white border-emerald-300 shadow-2xs scale-[1.01]'
                            : 'bg-slate-50/70 border-slate-200/70 opacity-75'
                        }`}
                      >
                        <span
                          className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-black border ${sdg.colorClass}`}
                        >
                          {sdg.code}
                        </span>
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 leading-tight">{sdg.name}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">{sdg.summary}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Vertical Scroll-Down Progression Spine */}
          <div className="lg:col-span-7 relative pl-6 sm:pl-10 space-y-6">
            {/* Vertical Connecting Spine */}
            <div className="absolute left-3 sm:left-4 top-6 bottom-6 w-0.5 bg-gradient-to-b from-emerald-500 via-teal-500 to-amber-500 rounded-full" />

            {impactSteps.map((step, index) => {
              const isActive = index === activeImpactIndex;
              return (
                <div
                  key={step.num}
                  ref={el => {
                    impactStepRefs.current[index] = el;
                  }}
                  data-step-index={index}
                  onClick={() => setActiveImpactIndex(index)}
                  className={`relative bg-white/95 rounded-3xl p-6 sm:p-8 border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-emerald-400 shadow-[0_14px_40px_rgba(16,185,129,0.12)] translate-x-1'
                      : 'border-slate-200/90 shadow-2xs hover:border-emerald-300'
                  }`}
                >
                  {/* Step Marker Node on Spine */}
                  <div
                    className={`absolute -left-[22px] sm:-left-[32px] top-8 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      isActive
                        ? 'bg-emerald-600 border-white ring-4 ring-emerald-200 scale-110'
                        : 'bg-white border-emerald-400'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-white' : 'bg-emerald-600'}`} />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`px-3 py-1 rounded-xl font-mono text-xs font-black transition-colors ${
                          isActive
                            ? 'bg-emerald-600 text-white'
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}
                      >
                        STEP {step.num}
                      </span>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        {step.subtitle}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                      {step.metric}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{step.description}</p>

                  {/* Step SDG Chips */}
                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Matched Goals:
                    </span>
                    {step.sdgs.map(key => {
                      const sdg = sdgCatalog[key];
                      return (
                        <span
                          key={key}
                          className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${sdg.colorClass}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${sdg.dotClass}`} />
                          {sdg.code} &bull; {sdg.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. MAJOR ACHIEVEMENTS — HORIZONTAL SCROLL TIMELINE */}
      <section id="achievements" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
              <Calendar className="w-3.5 h-3.5" />
              Chronological Milestones &bull; 2024 – 2026
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Major Achievements Timeline
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Scroll horizontally or click any milestone node along the timeline to explore national awards, Indian patents, grants, and IIT Madras NIRMAN seed funding.
            </p>
          </div>

          {/* Interactive Timeline Scroll Arrows */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollTimelineByOffset('LEFT')}
              disabled={activeAchievementIndex === 0}
              aria-label="Previous achievement"
              className="p-2.5 rounded-xl bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 shadow-2xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono font-bold text-slate-600 px-2">
              {activeAchievementIndex + 1} / {achievements.length}
            </span>
            <button
              type="button"
              onClick={() => scrollTimelineByOffset('RIGHT')}
              disabled={activeAchievementIndex === achievements.length - 1}
              aria-label="Next achievement"
              className="p-2.5 rounded-xl bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 shadow-2xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Date Scrubber Rail */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {achievements.map((item, idx) => (
            <button
              key={`pill-${idx}`}
              type="button"
              onClick={() => scrollTimelineToIndex(idx)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                activeAchievementIndex === idx
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-300 hover:text-emerald-800'
              }`}
            >
              {item.date} &bull; {item.highlight}
            </button>
          ))}
        </div>

        {/* Horizontal Snap Timeline Track */}
        <div className="relative">
          {/* Continuous Horizontal Timeline Connector Line */}
          <div className="hidden sm:block absolute top-[26px] left-6 right-6 h-0.5 bg-gradient-to-r from-emerald-300 via-teal-400 to-amber-400 pointer-events-none" />

          <div
            ref={timelineRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 pt-1"
          >
            {achievements.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = activeAchievementIndex === idx;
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
                  onClick={() => scrollTimelineToIndex(idx)}
                  className="snap-center shrink-0 w-[85vw] sm:w-[340px] flex flex-col gap-4 cursor-pointer group"
                >
                  {/* Timeline Milestone Date & Node */}
                  <div className="flex items-center gap-3 relative z-10 px-1">
                    <div
                      className={`w-12 h-12 rounded-2xl border flex items-center justify-center shadow-xs transition-transform group-hover:scale-105 ${
                        isSelected
                          ? 'bg-emerald-600 text-white border-emerald-500 ring-4 ring-emerald-100'
                          : 'bg-white text-emerald-700 border-slate-200'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="bg-white/95 px-3 py-1 rounded-full border border-slate-200 shadow-2xs">
                      <span className="font-mono text-xs font-black text-slate-900">{item.date}</span>
                    </div>
                  </div>

                  {/* Achievement Card Body */}
                  <div
                    className={`flex-1 bg-white/95 rounded-3xl p-6 border transition-all flex flex-col justify-between space-y-4 ${
                      isSelected
                        ? 'border-emerald-400 shadow-[0_14px_38px_rgba(16,185,129,0.12)]'
                        : 'border-slate-200/90 shadow-2xs hover:border-emerald-300'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {item.category}
                        </span>
                        <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${toneBadge}`}>
                          {item.highlight}
                        </span>
                      </div>

                      <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 text-[11px] font-bold text-emerald-800">
                      {item.org}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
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
              <a
                href="mailto:enviwrap@gmail.com"
                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/80 hover:border-emerald-200 transition-colors"
              >
                <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Email</span>
                  <span className="font-bold text-slate-900">enviwrap@gmail.com</span>
                </div>
              </a>
              <a
                href="tel:+916369067740"
                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/80 hover:border-emerald-200 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Phone</span>
                  <span className="font-bold text-slate-900">+91 6369067740</span>
                </div>
              </a>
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
            <a href="#impact" className="hover:text-emerald-700">SDG Impact</a>
            <a href="#achievements" className="hover:text-emerald-700">Timeline</a>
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
