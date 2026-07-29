import React, { useState } from 'react';
import { 
  ShieldCheck, 
  FileText, 
  BadgePercent, 
  CheckCircle2, 
  AlertTriangle, 
  Lock, 
  Search, 
  FileCode, 
  ArrowRight, 
  Zap, 
  Download, 
  HelpCircle,
  Clock,
  DollarSign,
  Briefcase,
  Layers,
  Terminal,
  Cpu,
  RefreshCw
} from 'lucide-react';

export type FeatureTab = 'malware' | 'licensing' | 'commission';

interface PlatformFeaturesHubProps {
  initialTab?: FeatureTab;
  onNavigateToBrowse?: () => void;
}

export const PlatformFeaturesHub: React.FC<PlatformFeaturesHubProps> = ({
  initialTab = 'malware',
  onNavigateToBrowse,
}) => {
  const [activeTab, setActiveTab] = useState<FeatureTab>(initialTab);
  const [calcPrice, setCalcPrice] = useState<number>(2500);

  // Sync state if prop changes
  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const sellerPayout = Math.round(calcPrice * 0.85);
  const platformFee = Math.round(calcPrice * 0.15);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-200">
      
      {/* HERO BANNER */}
      <div className="relative rounded-2xl overflow-hidden bg-black border border-gray-800 p-6 sm:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#1dbf73]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-neutral-900 text-gray-200 border border-neutral-700 px-3 py-1 rounded-full text-xs font-bold shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#1dbf73]" />
            <span>Platform Standards & Architecture</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Built for Trust: <span className="text-[#1dbf73] font-serif italic">Security, Clear Licensing & Fair Commissions.</span>
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            Weblio operates on three non-negotiable principles: 100% automated malware AST inspection before listing, unambiguous single-buyer licensing terms, and a transparent 15% platform commission that covers escrow, CDN delivery, and fraud prevention.
          </p>

          <div className="pt-2 flex flex-wrap gap-3 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('malware')}
              className={`px-4 py-2 rounded-xl border transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'malware' 
                  ? 'bg-[#1dbf73] text-white border-[#1dbf73] shadow-md font-bold' 
                  : 'bg-neutral-900/80 hover:bg-neutral-800 text-gray-300 border-neutral-700'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Malware Scanning</span>
            </button>

            <button
              onClick={() => setActiveTab('licensing')}
              className={`px-4 py-2 rounded-xl border transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'licensing' 
                  ? 'bg-[#1dbf73] text-white border-[#1dbf73] shadow-md font-bold' 
                  : 'bg-neutral-900/80 hover:bg-neutral-800 text-gray-300 border-neutral-700'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Single-Buyer License</span>
            </button>

            <button
              onClick={() => setActiveTab('commission')}
              className={`px-4 py-2 rounded-xl border transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'commission' 
                  ? 'bg-[#1dbf73] text-white border-[#1dbf73] shadow-md font-bold' 
                  : 'bg-neutral-900/80 hover:bg-neutral-800 text-gray-300 border-neutral-700'
              }`}
            >
              <BadgePercent className="w-4 h-4" />
              <span>15% Commission</span>
            </button>
          </div>
        </div>
      </div>

      {/* FEATURE TAB 1: SECURITY MALWARE SCANNING */}
      {activeTab === 'malware' && (
        <div className="space-y-8 animate-in fade-in duration-150">
          
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl text-[#1dbf73]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Automated Security & AST Malware Inspection</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">How Weblio inspects 100% of seller uploaded code archives before publication</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              Every source code file, mobile app package, or web component zip uploaded by sellers undergoes automated Static AST (Abstract Syntax Tree) inspection, malware signature matching, and file checksum fingerprinting. No unverified binary or suspicious script enters our public catalog.
            </p>

            {/* 4-Step Pipeline Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-[#1dbf73] uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                    Step 1
                  </span>
                  <FileCode className="w-4 h-4 text-[#1dbf73]" />
                </div>
                <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">AST Script Inspection</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-snug">
                  Parses JS, TS, Python, Dart, and Go source files for malicious <code className="text-[#1dbf73] font-mono">eval()</code> calls, obfuscated strings, or hidden reverse-shell socket listeners.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-[#1dbf73] uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                    Step 2
                  </span>
                  <Cpu className="w-4 h-4 text-[#1dbf73]" />
                </div>
                <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">Binary & Executable Check</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-snug">
                  Flags compiled binaries (<code className="text-[#1dbf73] font-mono">.exe</code>, <code className="text-[#1dbf73] font-mono">.dll</code>, <code className="text-[#1dbf73] font-mono">.so</code>) or rogue APK payloads not declared in product specifications.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-[#1dbf73] uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                    Step 3
                  </span>
                  <Lock className="w-4 h-4 text-[#1dbf73]" />
                </div>
                <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">SHA-256 Checksumming</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-snug">
                  Generates a cryptographic SHA-256 hash upon archive submission. Buyers can verify their downloaded zip against this hash.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-[#1dbf73] uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                    Step 4
                  </span>
                  <AlertTriangle className="w-4 h-4 text-[#1dbf73]" />
                </div>
                <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">Audit & Dispute Quarantine</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-snug">
                  Any flagged submission or open buyer dispute immediately freezes seller payout funds and triggers manual engineer review.
                </p>
              </div>

            </div>

            {/* Sample Safety Scan Report Visualizer */}
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-5 text-gray-200 font-mono text-xs space-y-3 shadow-inner">
              <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <Terminal className="w-4 h-4" />
                  <span>WEBLIO SAFETY SCANNER ENGINE v2.4</span>
                </div>
                <span className="text-[10px] text-gray-400 uppercase bg-emerald-950/80 border border-emerald-800 text-emerald-300 px-2 py-0.5 rounded">
                  Status: PASSED
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-[11px] text-gray-300">
                <div>
                  <span className="text-gray-500">Scan Timestamp:</span> 2026-07-29 09:40:00 UTC<br />
                  <span className="text-gray-500">Malware Findings:</span> <span className="text-emerald-400 font-bold">0 Signatures Detected</span><br />
                  <span className="text-gray-500">AST Compliance:</span> Strict TypeScript & Safe Python Execution
                </div>
                <div>
                  <span className="text-gray-500">SHA-256 Digest:</span> <span className="text-emerald-400 break-all font-mono">77889900aabbccddeeff00112233445566778899</span><br />
                  <span className="text-gray-500">Executable Check:</span> Clean (0 Unauthorized Binaries)
                </div>
              </div>

              <div className="pt-2 border-t border-gray-800/80 text-[10px] text-gray-400 flex items-center justify-between">
                <span>✓ All files verified safe for commercial deployment</span>
                <span className="text-emerald-400 font-bold">Protected by Weblio 7-Day Escrow</span>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* FEATURE TAB 2: SINGLE-BUYER LICENSE TERMS */}
      {activeTab === 'licensing' && (
        <div className="space-y-8 animate-in fade-in duration-150">
          
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl text-[#1dbf73]">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Single-Buyer Commercial Licensing Terms</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">Transparent rights, single-buyer usage parameters, and anti-piracy protections</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              When you purchase a code repository, mobile app, or UI kit on Weblio, you acquire a cryptographically signed license tied directly to your buyer email address. Here is how each license tier works:
            </p>

            {/* 3 License Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              
              <div className="border border-gray-200 dark:border-gray-800 rounded-2xl p-6 bg-gray-50 dark:bg-gray-950 space-y-4">
                <div className="inline-block bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded">
                  Tier 1
                </div>
                <h3 className="text-lg font-extrabold text-gray-900 dark:text-gray-100">Single Project License</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Ideal for single client websites, personal apps, or single product deployments.
                </p>
                
                <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-300 pt-2 border-t border-gray-200 dark:border-gray-800">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1dbf73] shrink-0 mt-0.5" />
                    <span>1 End Product or Client Deployment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1dbf73] shrink-0 mt-0.5" />
                    <span>Commercial & Monitored Use Allowed</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1dbf73] shrink-0 mt-0.5" />
                    <span>Full Source Code Customization</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-400">
                    <span className="text-red-500 font-bold shrink-0">✕</span>
                    <span>No Multi-Client Agency Reuse</span>
                  </li>
                </ul>
              </div>

              <div className="border-2 border-[#1dbf73] rounded-2xl p-6 bg-emerald-50/20 dark:bg-emerald-950/20 space-y-4 relative shadow-md">
                <div className="absolute top-4 right-4 bg-[#1dbf73] text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded">
                  Popular for Agencies
                </div>
                <div className="inline-block bg-[#1dbf73]/20 text-[#1dbf73] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded">
                  Tier 2
                </div>
                <h3 className="text-lg font-extrabold text-gray-900 dark:text-gray-100">Extended Commercial</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Built for agencies, freelancers, and SaaS builders running multi-tenant solutions.
                </p>
                
                <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-300 pt-2 border-t border-emerald-200 dark:border-emerald-800">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1dbf73] shrink-0 mt-0.5" />
                    <span>Unlimited Commercial Deployments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1dbf73] shrink-0 mt-0.5" />
                    <span>SaaS & Multi-Tenant Integration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1dbf73] shrink-0 mt-0.5" />
                    <span>Lifetime Seller Patch Updates</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-400">
                    <span className="text-red-500 font-bold shrink-0">✕</span>
                    <span>Cannot Resell Uncompiled Source</span>
                  </li>
                </ul>
              </div>

              <div className="border border-gray-200 dark:border-gray-800 rounded-2xl p-6 bg-gray-50 dark:bg-gray-950 space-y-4">
                <div className="inline-block bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded">
                  Tier 3
                </div>
                <h3 className="text-lg font-extrabold text-gray-900 dark:text-gray-100">Unrestricted Resell</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Grants white-label rights to re-brand, bundle into web generators, or sub-license.
                </p>
                
                <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-300 pt-2 border-t border-gray-200 dark:border-gray-800">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1dbf73] shrink-0 mt-0.5" />
                    <span>Full Whitelabel & Re-Branding Rights</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1dbf73] shrink-0 mt-0.5" />
                    <span>Bundle Inside App Generators</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1dbf73] shrink-0 mt-0.5" />
                    <span>Complete Ownership Rights Transfer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1dbf73] shrink-0 mt-0.5" />
                    <span>Includes Raw Figma & Protobuf Source</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Anti-Piracy Notice */}
            <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 rounded-xl p-4 text-xs text-amber-900 dark:text-amber-200 space-y-2">
              <div className="flex items-center gap-2 font-bold">
                <Lock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>Anti-Piracy Watermarking & Signed Token Downloads</span>
              </div>
              <p className="text-[11px] leading-relaxed opacity-90">
                Downloads generated on Weblio are served via tokenized, time-limited signed URLs that embed cryptographic buyer identifiers. Attempting to mirror raw uncompiled source files on public pirate forums violates international copyright law and immediately revokes license validity.
              </p>
            </div>

          </div>

        </div>
      )}

      {/* FEATURE TAB 3: 15% PLATFORM COMMISSION */}
      {activeTab === 'commission' && (
        <div className="space-y-8 animate-in fade-in duration-150">
          
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl text-[#1dbf73]">
                <BadgePercent className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Transparent 15% Platform Commission</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">Sellers keep 85% of earnings. Zero listing fees, zero hidden renewal charges.</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              We believe creators should keep the vast majority of their hard-earned income. Weblio charges a flat <strong className="text-[#1dbf73]">15% commission</strong> on completed orders. There are no monthly store listing fees, setup costs, or paywalls to submit products.
            </p>

            {/* Interactive Earnings Calculator */}
            <div className="bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 space-y-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-4">
                <div>
                  <h3 className="text-base font-extrabold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-[#1dbf73]" /> Interactive Seller Revenue Calculator
                  </h3>
                  <p className="text-xs text-gray-500">Calculate exact seller net payouts and platform fees for any product price</p>
                </div>

                <div className="flex items-center gap-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-3 py-1.5 rounded-xl">
                  <span className="text-xs font-semibold text-gray-500">Product Price:</span>
                  <span className="text-lg font-black text-[#1dbf73]">₹{calcPrice}</span>
                </div>
              </div>

              {/* Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-gray-500">
                  <span>₹500</span>
                  <span>Drag slider to test product price</span>
                  <span>₹50,000</span>
                </div>
                <input 
                  type="range"
                  min="500"
                  max="50000"
                  step="500"
                  value={calcPrice}
                  onChange={(e) => setCalcPrice(Number(e.target.value))}
                  className="w-full accent-[#1dbf73] cursor-pointer"
                />
              </div>

              {/* Revenue Breakdown Display */}
              <div className="grid sm:grid-cols-2 gap-4">
                
                <div className="bg-emerald-500/10 border border-[#1dbf73]/40 rounded-xl p-5 space-y-1">
                  <span className="text-xs font-extrabold text-[#1dbf73] uppercase tracking-wider block">Seller Net Payout (85%)</span>
                  <div className="text-3xl font-black text-gray-900 dark:text-white">₹{sellerPayout}</div>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 pt-1">
                    Transferred directly to your bank account or UPI after the 7-day buyer inspection window.
                  </p>
                </div>

                <div className="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 space-y-1">
                  <span className="text-xs font-extrabold text-gray-500 dark:text-gray-400 uppercase tracking-wider block">Weblio Commission (15%)</span>
                  <div className="text-3xl font-black text-gray-700 dark:text-gray-300">₹{platformFee}</div>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 pt-1">
                    Covers payment gateway fees, AST security scanning, signed CDN delivery, and escrow support.
                  </p>
                </div>

              </div>

            </div>

            {/* What 15% Covers */}
            <div className="space-y-3">
              <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">What does the 15% Platform Commission cover?</h3>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                
                <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 space-y-1">
                  <Zap className="w-4 h-4 text-[#1dbf73]" />
                  <span className="font-bold text-gray-900 dark:text-gray-100 block">High-Speed CDN</span>
                  <span className="text-gray-500 text-[11px]">Unlimited signed download bandwidth globally.</span>
                </div>

                <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 space-y-1">
                  <ShieldCheck className="w-4 h-4 text-[#1dbf73]" />
                  <span className="font-bold text-gray-900 dark:text-gray-100 block">Security Scans</span>
                  <span className="text-gray-500 text-[11px]">Automated static AST analysis on every submission.</span>
                </div>

                <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 space-y-1">
                  <Lock className="w-4 h-4 text-[#1dbf73]" />
                  <span className="font-bold text-gray-900 dark:text-gray-100 block">7-Day Escrow</span>
                  <span className="text-gray-500 text-[11px]">Payment protection and automated dispute handling.</span>
                </div>

                <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 space-y-1">
                  <Clock className="w-4 h-4 text-[#1dbf73]" />
                  <span className="font-bold text-gray-900 dark:text-gray-100 block">Automated Payouts</span>
                  <span className="text-gray-500 text-[11px]">Direct bank wire / UPI payout routing.</span>
                </div>

              </div>
            </div>

          </div>

        </div>
      )}

      {/* FOOTER CTA BAR */}
      <div className="bg-gradient-to-r from-gray-900 to-black text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border border-gray-800 shadow-xl">
        <div>
          <h3 className="text-lg font-extrabold">Ready to Explore Verified Digital Assets?</h3>
          <p className="text-xs text-gray-400">Browse hundreds of verified code repositories, scripts, and UI templates.</p>
        </div>

        {onNavigateToBrowse && (
          <button
            onClick={onNavigateToBrowse}
            className="bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold px-6 py-3 rounded-xl text-xs transition-all shadow-lg flex items-center gap-2 cursor-pointer shrink-0"
          >
            <span>Browse Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

    </div>
  );
};
