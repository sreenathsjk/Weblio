import React, { useState } from 'react';
import { 
  HelpCircle, 
  ShieldCheck, 
  Key, 
  Download, 
  CreditCard, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  FileCode, 
  Sparkles, 
  AlertCircle, 
  DollarSign, 
  CheckCircle2, 
  Users, 
  BookOpen,
  Lock,
  ArrowRight
} from 'lucide-react';

interface FaqItem {
  id: string;
  category: 'buyers' | 'sellers' | 'safety' | 'licensing' | 'payments';
  question: string;
  answer: string;
  tags: string[];
  audience: 'buyer' | 'seller' | 'both';
}

const FAQ_DATA: FaqItem[] = [
  {
    id: 'safety-scan-work',
    category: 'safety',
    question: 'How does the automated safety scan work?',
    answer: 'Every source code archive uploaded by a seller immediately enters our automated isolation sandbox before being published. The pipeline executes 3-tier static analysis: (1) Bytecode & AST scanning for obfuscated telemetry, keyloggers, or reverse shells; (2) Dependency vulnerability checks against standard security databases (CVE/NVD); and (3) Cryptographic SHA-256 checksum generation. Clean files receive an active Trust Badge, and buyers can inspect scan logs in our public Safety Audit Queue.',
    tags: ['Safety', 'Malware', 'Checksum', 'Audit'],
    audience: 'both',
  },
  {
    id: 'license-limitations',
    category: 'licensing',
    question: 'What are the license limitations for source code?',
    answer: 'Weblio offers three distinct single-buyer license tiers: (1) Standard Commercial License allows use in 1 end product/client project; (2) Extended License permits unlimited commercial deployments, client deliverables, or SaaS applications; (3) Whitelabel/Resell Rights allows re-branding or sub-licensing. Under ALL licenses, re-distributing or re-selling the raw uncompiled source code files on another public marketplace is strictly prohibited and enforced via cryptographically signed licenses.',
    tags: ['Licensing', 'Commercial', 'SaaS', 'Whitelabel'],
    audience: 'both',
  },
  {
    id: 'signed-download-delivery',
    category: 'safety',
    question: 'How do direct downloads and signed URLs work?',
    answer: 'Once payment is processed, Weblio generates a tokenized, time-limited signed URL bound to your buyer email address. Downloads are available instantly in your "Buyer Orders" hub. Each download attempt logs IP and timestamp parameters for anti-piracy protection. You receive lifetime access to re-download your package and any future seller updates.',
    tags: ['Downloads', 'Signed URL', 'Orders'],
    audience: 'buyer',
  },
  {
    id: 'escrow-refund-disputes',
    category: 'payments',
    question: 'How does buyer protection and escrow work?',
    answer: 'Buyer payments are held in escrow for a 7-day verification window. If an uploaded archive contains broken files, missing dependencies, or fails execution according to its product listing specifications, buyers can initiate a dispute claim from the Buyer Orders modal. Claims are reviewed by our platform audit desk, and funds are held until resolved or refunded.',
    tags: ['Escrow', 'Refunds', 'Disputes', 'Razorpay'],
    audience: 'buyer',
  },
  {
    id: 'seller-fees-payouts',
    category: 'sellers',
    question: 'What fees does Weblio charge sellers, and how do payouts work?',
    answer: 'Weblio charges a competitive flat 15% marketplace commission on completed sales. There are zero listing fees or upfront costs. Payouts accumulate in your Seller Dashboard and can be withdrawn directly via Razorpay Route / UPI / Bank Wire once the 7-day buyer inspection window clears.',
    tags: ['Seller', 'Payouts', '15% Fee', 'Commission'],
    audience: 'seller',
  },
  {
    id: 'code-updates-versioning',
    category: 'sellers',
    question: 'Can sellers update their source code after listing?',
    answer: 'Yes! Sellers can edit listings or upload updated package versions directly from their Seller Dashboard. When a seller updates an archive, previous verified buyers automatically gain access to download the latest codebase from their Buyer Orders hub at no additional charge.',
    tags: ['Updates', 'Versioning', 'Maintenance'],
    audience: 'seller',
  },
  {
    id: 'presale-questions',
    category: 'buyers',
    question: 'Can I ask the seller technical questions before buying?',
    answer: 'Absolutely. Every product listing page includes an active Pre-Sale Q&A section where you can ask about framework compatibility, API integrations, hardware requirements, or custom modifications. Sellers are notified and respond directly on the listing.',
    tags: ['Pre-Sale', 'Q&A', 'Support'],
    audience: 'buyer',
  },
  {
    id: 'custom-modifications',
    category: 'buyers',
    question: 'Can I hire the seller to customize or install the code for me?',
    answer: 'Yes, many sellers include custom setup or installation options in their Extended licenses, or you can contact sellers directly through the product listing Q&A to discuss custom milestone work or retainer services.',
    tags: ['Customization', 'Installation', 'Freelance'],
    audience: 'buyer',
  }
];

export const FaqHub: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'buyers' | 'sellers' | 'safety' | 'licensing' | 'payments'>('all');
  const [expandedId, setExpandedId] = useState<string | null>('safety-scan-work');

  // Filter logic
  const filteredFaqs = FAQ_DATA.filter((faq) => {
    const matchesTab = activeTab === 'all' || faq.category === activeTab;
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  const toggleAccordion = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-black border border-gray-800 p-6 sm:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#1dbf73]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-neutral-900 text-gray-200 border border-neutral-700 px-3 py-1 rounded-full text-xs font-bold shadow-xs">
            <BookOpen className="w-3.5 h-3.5 text-[#1dbf73]" />
            <span>Help Center & FAQ</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-snug">
            Got Questions? <span className="text-[#1dbf73] font-serif italic">We've Got Clear Answers.</span>
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            Everything you need to know about our automated malware scanning, single-buyer commercial licensing, payment escrow protection, and seller payouts.
          </p>

          {/* Search Box */}
          <div className="relative flex items-center max-w-xl bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200 focus-within:ring-2 focus-within:ring-[#1dbf73] transition-all">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5" />
            <input
              type="text"
              placeholder="Search questions (e.g. safety scan, licensing, payouts, escrow)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent pl-10 pr-4 py-3 text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="mr-3 text-xs font-bold text-gray-400 hover:text-gray-600 bg-gray-100 rounded-full w-5 h-5 flex items-center justify-center shrink-0"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Trust Highlights Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs flex items-start gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-50 text-[#1dbf73] border border-emerald-200 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-xs text-gray-900">0 Malware Guarantee</h3>
            <p className="text-[11px] text-gray-500 mt-0.5">Automated AST & vulnerability scans on every ZIP archive.</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs flex items-start gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-50 text-[#1dbf73] border border-emerald-200 shrink-0">
            <Key className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-xs text-gray-900">Verified Licensing</h3>
            <p className="text-[11px] text-gray-500 mt-0.5">Clear commercial rights for SaaS, client, or custom apps.</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs flex items-start gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-50 text-[#1dbf73] border border-emerald-200 shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-xs text-gray-900">7-Day Escrow Protection</h3>
            <p className="text-[11px] text-gray-500 mt-0.5">Funds held safely in escrow until source code is inspected.</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs flex items-start gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-50 text-[#1dbf73] border border-emerald-200 shrink-0">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-xs text-gray-900">Fair 15% Seller Fee</h3>
            <p className="text-[11px] text-gray-500 mt-0.5">Transparent payouts with zero hidden listing charges.</p>
          </div>
        </div>

      </div>

      {/* Category Tabs */}
      <div className="bg-white border border-gray-200 rounded-xl p-1.5 flex items-center gap-1 overflow-x-auto shadow-xs">
        {[
          { id: 'all', label: 'All Questions' },
          { id: 'buyers', label: 'For Buyers' },
          { id: 'sellers', label: 'For Sellers' },
          { id: 'safety', label: 'Safety & Scans' },
          { id: 'licensing', label: 'Licensing & Rights' },
          { id: 'payments', label: 'Payments & Escrow' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-[#1dbf73] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center text-gray-500 shadow-xs space-y-2">
            <HelpCircle className="w-10 h-10 text-[#1dbf73] mx-auto" />
            <h3 className="text-sm font-bold text-gray-800">No matching questions found</h3>
            <p className="text-xs text-gray-500 max-w-xs mx-auto">Try searching for keywords like "license", "scan", "dispute", or "payout".</p>
            <button
              onClick={() => {
                setActiveTab('all');
                setSearchQuery('');
              }}
              className="bg-[#1dbf73] hover:bg-[#19a463] text-white text-xs font-bold px-3.5 py-2 rounded-lg mt-2"
            >
              Reset Search
            </button>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isExpanded = expandedId === faq.id;

            return (
              <div
                key={faq.id}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-2xs transition-all hover:border-gray-300"
              >
                {/* Question Header */}
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-gray-900 text-xs sm:text-sm hover:bg-gray-50/80 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#1dbf73] shrink-0" />
                    <span>{faq.question}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline-block bg-emerald-50 text-[#1dbf73] text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-200 uppercase">
                      {faq.category}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-[#1dbf73]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                </button>

                {/* Answer Content */}
                {isExpanded && (
                  <div className="px-4 pb-5 pt-1 sm:px-5 sm:pb-6 border-t border-gray-100 bg-gray-50/50 space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
                    <p>{faq.answer}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-2">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Related:</span>
                      {faq.tags.map((t) => (
                        <span key={t} className="bg-white text-gray-600 border border-gray-200 px-2 py-0.5 rounded text-[10px] font-semibold">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Support / Help Desk Footer CTA */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-[#1dbf73] font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Still Have Questions?</span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-gray-900">Need specific pre-sale clarification or technical assistance?</h3>
          <p className="text-xs text-gray-500">Ask sellers directly on any listing page or check our live Safety Audit Queue logs.</p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#audit"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold px-5 py-2.5 rounded-lg text-xs transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <span>Explore Safety Audits</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

    </div>
  );
};
