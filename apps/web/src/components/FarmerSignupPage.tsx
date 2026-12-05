import React, { useState } from 'react';
import { PublicSiteHeader, PublicNavHandlers } from './PublicSiteHeader.js';
import { BrandWatermark } from './ui/BrandWatermark.js';
import {
  Leaf,
  MapPin,
  Sprout,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Phone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Building2,
  Droplets,
  Layers,
  Award,
  AlertCircle,
  Sparkles
} from 'lucide-react';

interface AuthenticatedUser {
  id: string;
  email: string;
  role: any;
  orgId: string;
  firstName: string;
  lastName: string;
  orgName: string;
}

interface FarmerSignupPageProps {
  onBack?: () => void;
  onNavigateToLogin?: () => void;
  onSignupCompleteAndLogin?: (user: AuthenticatedUser) => void;
  onFarmerEnrolledInWorkspace?: (payload: { farmer: any; plot: any }) => void;
  isEmbeddedInWorkspace?: boolean;
  siteNav?: PublicNavHandlers;
}

const PROGRAMMES_LIST = [
  { id: 'prg-scope3-cotton', label: 'Scope 3 Sustainable Cotton' },
  { id: 'prg-soc-pollachi', label: 'Soil Organic Carbon (SOC) Sequestration' },
  { id: 'prg-biomass-perundurai', label: 'Biomass Zero-Burning & Briquetting' },
  { id: 'prg-dairy-biogas', label: 'Dairy Biogas & Methane Capture' }
];

export const FarmerSignupPage: React.FC<FarmerSignupPageProps> = ({
  onBack,
  onNavigateToLogin,
  onSignupCompleteAndLogin,
  onFarmerEnrolledInWorkspace,
  isEmbeddedInWorkspace = false,
  siteNav
}) => {
  // Section 1: Personal & Login Identity
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fpoOrgName, setFpoOrgName] = useState('Kovai Agro Producers FPO');

  // Section 2: Location & Land Cadastral
  const [state, setState] = useState('Tamil Nadu');
  const [district, setDistrict] = useState('Coimbatore');
  const [taluk, setTaluk] = useState('Annur Taluk');
  const [village, setVillage] = useState('Annur');
  const [pattaNumber, setPattaNumber] = useState('');
  const [surveyNumber, setSurveyNumber] = useState('');
  const [areaAcres, setAreaAcres] = useState<string>('3.50');
  const [areaHa, setAreaHa] = useState<string>('1.42');

  // Section 3: Crop, Soil & Programmes
  const [primaryCrop, setPrimaryCrop] = useState('Cotton (MCU-5)');
  const [cropSeason, setCropSeason] = useState('2026 Kharif');
  const [soilTexture, setSoilTexture] = useState<'BLACK_COTTON' | 'RED_LOAM' | 'ALLUVIAL'>('BLACK_COTTON');
  const [irrigationSource, setIrrigationSource] = useState<'BOREWELL' | 'CANAL' | 'OPEN_WELL' | 'RAINFED'>('BOREWELL');
  const [activeProgrammes, setActiveProgrammes] = useState<string[]>([
    'prg-scope3-cotton',
    'prg-soc-pollachi'
  ]);

  // Section 4: KYC & Consent
  const [aadhaarLast4, setAadhaarLast4] = useState('');
  const [consentGranted, setConsentGranted] = useState(true);

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [enrolledResult, setEnrolledResult] = useState<any | null>(null);

  const handleAcresChange = (val: string) => {
    setAreaAcres(val);
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0) {
      setAreaHa((num * 0.4047).toFixed(2));
    } else {
      setAreaHa('');
    }
  };

  const handleHaChange = (val: string) => {
    setAreaHa(val);
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0) {
      setAreaAcres((num / 0.4047).toFixed(2));
    } else {
      setAreaAcres('');
    }
  };

  const toggleProgramme = (id: string) => {
    setActiveProgrammes(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = fullName.trim();
    const cleanPhone = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setError('Please enter the farmer’s full legal name.');
      return;
    }
    if (!/^[0-9]{10}$/.test(cleanPhone)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!village.trim() || !district.trim()) {
      setError('Village and District details are required.');
      return;
    }
    if (!consentGranted) {
      setError('Digital participation consent is mandatory to enroll a parcel.');
      return;
    }
    if (password && password.trim().length > 0 && password.trim().length < 6) {
      setError('Account password must be at least 6 characters (or leave blank for default portal access).');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/farmers/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: cleanName,
          phone: cleanPhone,
          email: email.trim() || undefined,
          password: password.trim() || undefined,
          fpoOrgName,
          state,
          district,
          taluk,
          village,
          pattaNumber: pattaNumber.trim() || undefined,
          surveyNumber: surveyNumber.trim() || undefined,
          areaAcres: Number(areaAcres) || 3.5,
          areaHa: Number(areaHa) || 1.42,
          primaryCrop,
          cropSeason,
          soilTexture,
          irrigationSource,
          activeProgrammes,
          aadhaarLast4: aadhaarLast4.trim() || undefined,
          consentGranted
        })
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error || 'Could not complete farmer enrollment. Please check details and try again.');
        setIsSubmitting(false);
        return;
      }

      setEnrolledResult(data);
      if (onFarmerEnrolledInWorkspace && data.farmer && data.plot) {
        onFarmerEnrolledInWorkspace({ farmer: data.farmer, plot: data.plot });
      }
    } catch {
      setError('Unable to reach enrollment server. Please verify the API service is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setPassword('');
    setPattaNumber('');
    setSurveyNumber('');
    setAadhaarLast4('');
    setEnrolledResult(null);
    setError('');
  };

  // Success View after Registration
  if (enrolledResult) {
    return (
      <div className={isEmbeddedInWorkspace ? 'py-4 max-w-3xl mx-auto' : 'min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-8 flex items-center justify-center'}>
        <div className="bg-white rounded-3xl max-w-2xl w-full p-8 sm:p-10 border border-emerald-200 shadow-xl space-y-6">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Enrollment Complete &amp; Synced
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-1">
                Welcome, {enrolledResult.farmer.fullName}
              </h2>
              <p className="text-xs text-slate-500">
                Farmer profile, cadastral parcel, baseline soil telemetry, and portal login are now active.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
              <span className="text-[10px] font-bold uppercase text-emerald-800 block">Farmer Registry Code</span>
              <span className="text-base font-black text-slate-900 font-mono mt-0.5 block">
                {enrolledResult.farmer.farmerCode}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
              <span className="text-[10px] font-bold uppercase text-emerald-800 block">Registered Farm Plot ID</span>
              <span className="text-base font-black text-slate-900 font-mono mt-0.5 block">
                {enrolledResult.plot.plotCode} ({enrolledResult.plot.areaHa} Ha)
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-500 block">Portal Login Email</span>
              <span className="text-sm font-bold text-slate-900 font-mono mt-0.5 block truncate">
                {enrolledResult.userAccount.email}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-500 block">Patta &amp; Survey Record</span>
              <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                Patta #{enrolledResult.plot.cadastral?.pattaNumber} &bull; {enrolledResult.plot.cadastral?.surveyNumber}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-100">
            {isEmbeddedInWorkspace ? (
              <>
                <button
                  onClick={resetForm}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-all cursor-pointer"
                >
                  Enroll Another Farmer
                </button>
                {onBack && (
                  <button
                    onClick={onBack}
                    className="px-6 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all cursor-pointer"
                  >
                    Return to Operations Desk
                  </button>
                )}
              </>
            ) : (
              <>
                {onNavigateToLogin && (
                  <button
                    onClick={onNavigateToLogin}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-all cursor-pointer"
                  >
                    Go to Login Page
                  </button>
                )}
                {onSignupCompleteAndLogin && (
                  <button
                    onClick={() => onSignupCompleteAndLogin(enrolledResult.userAccount)}
                    className="px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>Enter Farmer Portal Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={isEmbeddedInWorkspace ? 'space-y-6 pb-12' : 'min-h-screen bg-[#F8FAFC] text-slate-900 font-sans pb-20 relative overflow-x-clip'}>
      {!isEmbeddedInWorkspace && (
        <>
          <BrandWatermark />
          <div className="absolute top-0 left-1/4 w-[650px] h-[350px] bg-gradient-to-tr from-emerald-100/70 via-teal-100/50 to-sky-100/40 blur-[130px] rounded-full pointer-events-none z-0" />
          <PublicSiteHeader
            activePage="FARMER_SIGNUP"
            nav={
              siteNav || {
                onNavigateHome: onBack || (() => {}),
                onNavigateLogin: onNavigateToLogin || (() => {})
              }
            }
          />
        </>
      )}

      <div className={isEmbeddedInWorkspace ? 'relative z-10 max-w-5xl mx-auto space-y-6' : 'relative z-10 max-w-5xl mx-auto px-4 sm:px-8 pt-10 space-y-6'}>
        {/* Header Card */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <img
              src="/images/enviwrap-logo.png"
              alt="ENVIWRAP"
              className="w-12 h-12 rounded-2xl bg-white border border-emerald-200 p-1 object-contain shrink-0 shadow-2xs"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Farmer Signup &amp; Parcel Enrollment
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Instant SOC &amp; Portal Sync
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Complete farmer identity, land cadastre (Patta &amp; Survey), and crop details below to register immediately into ENVIWRAP MRV.
              </p>
            </div>
          </div>

          {isEmbeddedInWorkspace && onBack && (
            <button
              onClick={onBack}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer self-start"
            >
              &larr; Back to Workspace
            </button>
          )}
        </div>

        {error && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* SECTION 1: PERSONAL & PORTAL ACCESS */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-2 text-sm font-black text-slate-900">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black flex items-center justify-center">
                  1
                </span>
                <span>Farmer Identity &amp; Portal Login Credentials</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-400">Required Profile</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Full Legal Name *</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="e.g. Palanisamy Gounder"
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none font-medium"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-emerald-600" /> Primary Mobile Number (10 digits) *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="e.g. 9842211045"
                  maxLength={10}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none font-mono"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-emerald-600" /> FPO / Cooperative Organization
                </label>
                <select
                  value={fpoOrgName}
                  onChange={e => setFpoOrgName(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none font-semibold cursor-pointer"
                >
                  <option value="Kovai Agro Producers FPO">Kovai Agro Producers FPO</option>
                  <option value="Pollachi Agroforestry Cluster">Pollachi Agroforestry Cluster</option>
                  <option value="Erode Organic Growers Collective">Erode Organic Growers Collective</option>
                  <option value="Thanjavur Delta Growers Federation">Thanjavur Delta Growers Federation</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-emerald-600" /> Portal Email (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Auto-generated if left blank"
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-emerald-600" /> Account Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Min 6 characters (default: password123)"
                    className="w-full p-3 pr-10 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Aadhaar / Kisan ID Last 4 Digits</label>
                <input
                  type="text"
                  maxLength={4}
                  value={aadhaarLast4}
                  onChange={e => setAadhaarLast4(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 4821"
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: LOCATION & CADASTRAL LAND DETAILS */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-2 text-sm font-black text-slate-900">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black flex items-center justify-center">
                  2
                </span>
                <span>Location &amp; Cadastral Land Record (Patta-Chitta)</span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Auto-Creates GIS Parcel
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1.5">State *</label>
                <input
                  type="text"
                  value={state}
                  onChange={e => setState(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">District *</label>
                <select
                  value={district}
                  onChange={e => setDistrict(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none font-semibold cursor-pointer"
                >
                  <option value="Coimbatore">Coimbatore</option>
                  <option value="Tiruppur">Tiruppur</option>
                  <option value="Erode">Erode</option>
                  <option value="Pollachi">Pollachi</option>
                  <option value="Thanjavur">Thanjavur</option>
                  <option value="Salem">Salem</option>
                  <option value="Madurai">Madurai</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Taluk / Block *</label>
                <input
                  type="text"
                  value={taluk}
                  onChange={e => setTaluk(e.target.value)}
                  placeholder="e.g. Annur Taluk"
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Revenue Village *</label>
                <input
                  type="text"
                  value={village}
                  onChange={e => setVillage(e.target.value)}
                  placeholder="e.g. Kariampalayam"
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Patta Number</label>
                <input
                  type="text"
                  value={pattaNumber}
                  onChange={e => setPattaNumber(e.target.value)}
                  placeholder="e.g. 1542"
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Survey / Sub-Division No.</label>
                <input
                  type="text"
                  value={surveyNumber}
                  onChange={e => setSurveyNumber(e.target.value)}
                  placeholder="e.g. SF No. 210/2B"
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Land Area (Acres) *</label>
                <input
                  type="number"
                  step="0.01"
                  value={areaAcres}
                  onChange={e => handleAcresChange(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none font-bold tabular-nums"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Land Area (Hectares) *</label>
                <input
                  type="number"
                  step="0.01"
                  value={areaHa}
                  onChange={e => handleHaChange(e.target.value)}
                  className="w-full p-3 rounded-xl border border-emerald-200 bg-emerald-50/50 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none font-bold text-emerald-800 tabular-nums"
                  required
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: CROP, SOIL & CARBON PROGRAMMES */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-2 text-sm font-black text-slate-900">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black flex items-center justify-center">
                  3
                </span>
                <span>Crop Profile, Soil Baseline &amp; Climate Programmes</span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                <Sprout className="w-3.5 h-3.5" /> Auto-Linked to SOC Registry
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Primary Crop *</label>
                <select
                  value={primaryCrop}
                  onChange={e => setPrimaryCrop(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none font-semibold cursor-pointer"
                >
                  <option value="Cotton (MCU-5)">Cotton (MCU-5)</option>
                  <option value="Paddy (CO-51)">Paddy (CO-51 / AWD Rice)</option>
                  <option value="Hybrid Maize">Hybrid Maize</option>
                  <option value="Sugarcane">Sugarcane</option>
                  <option value="Turmeric">Turmeric</option>
                  <option value="Coconut & Intercrop">Coconut &amp; Intercrop</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Cropping Season</label>
                <select
                  value={cropSeason}
                  onChange={e => setCropSeason(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none font-semibold cursor-pointer"
                >
                  <option value="2026 Kharif">2026 Kharif</option>
                  <option value="2026-27 Rabi">2026-27 Rabi</option>
                  <option value="Samba 2026">Samba 2026</option>
                  <option value="Perennial 2026">Perennial 2026</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Soil Classification</label>
                <select
                  value={soilTexture}
                  onChange={e => setSoilTexture(e.target.value as any)}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none font-semibold cursor-pointer"
                >
                  <option value="BLACK_COTTON">Black Cotton Clay Loam</option>
                  <option value="RED_LOAM">Red Sandy Clay Loam</option>
                  <option value="ALLUVIAL">Alluvial Silt Loam</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-sky-600" /> Irrigation Source
                </label>
                <select
                  value={irrigationSource}
                  onChange={e => setIrrigationSource(e.target.value as any)}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none font-semibold cursor-pointer"
                >
                  <option value="BOREWELL">Drip / Borewell</option>
                  <option value="CANAL">Canal Irrigation (AWD)</option>
                  <option value="OPEN_WELL">Open Well</option>
                  <option value="RAINFED">Rainfed</option>
                </select>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <label className="block font-bold text-slate-700 text-xs flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-emerald-600" /> Enrolled Decarbonization Programmes
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {PROGRAMMES_LIST.map(prg => {
                  const selected = activeProgrammes.includes(prg.id);
                  return (
                    <button
                      type="button"
                      key={prg.id}
                      onClick={() => toggleProgramme(prg.id)}
                      className={`p-3 rounded-xl text-left text-xs font-semibold border transition-all flex items-center gap-2 cursor-pointer ${
                        selected
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-900 shadow-2xs'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${selected ? 'text-emerald-600' : 'text-slate-300'}`} />
                      <span>{prg.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* SECTION 4: DIGITAL CONSENT & SUBMIT */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-xs space-y-5">
            <label className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 cursor-pointer">
              <input
                type="checkbox"
                checked={consentGranted}
                onChange={e => setConsentGranted(e.target.checked)}
                className="mt-1 rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
              />
              <div className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-emerald-950 block mb-0.5">
                  Digital Participation &amp; Data Governance Consent *
                </strong>
                Farmer consents to enroll the specified land parcel into ENVIWRAP Scope 3 &amp; Soil Organic Carbon programmes, authorizing satellite monitoring, physical soil core analysis, and verified carbon credit issuance under Verra VM0042 &amp; ISO 14064-2.
              </div>
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div className="text-xs text-slate-500 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Auto-generates verified parcel polygon, farmer login credentials &amp; SOC baseline.</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-7 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isSubmitting ? 'Enrolling Farmer & Land Parcel...' : 'Complete Farmer Signup & Enrollment'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
