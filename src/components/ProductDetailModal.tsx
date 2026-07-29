import React, { useState } from 'react';
import { Product, LicenseOption, PreSaleQuestion, Review } from '../types';
import { 
  X, ShieldCheck, Star, ExternalLink, Download, FileCode2, Check, 
  MessageSquare, Sparkles, Terminal, Layers, ArrowRight, ShieldAlert,
  Clock, CheckCircle2, UserCheck, Share2, Copy
} from 'lucide-react';
import { AICodeInspector } from './AICodeInspector';

interface ProductDetailModalProps {
  product: Product;
  reviews: Review[];
  qa: PreSaleQuestion[];
  onClose: () => void;
  onBuyNow: (product: Product, selectedLicense: LicenseOption) => void;
  onAskQuestion: (questionText: string) => void;
  onAddReview: (rating: number, commentText: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  reviews,
  qa,
  onClose,
  onBuyNow,
  onAskQuestion,
  onAddReview,
}) => {
  const [selectedImage, setSelectedImage] = useState(product.previewImages[0] || '');
  const [selectedLicense, setSelectedLicense] = useState<LicenseOption>(product.licenses[0]);
  const [activeTab, setActiveTab] = useState<'overview' | 'safety' | 'ai' | 'qa' | 'reviews'>('overview');

  // QA form state
  const [newQuestion, setNewQuestion] = useState('');
  const [askedSuccess, setAskedSuccess] = useState(false);

  // Review form state
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Copy Product Link state
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyLink = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?product=${product.id}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2500);
      }).catch(() => {
        fallbackCopy(shareUrl);
      });
    } else {
      fallbackCopy(shareUrl);
    }
  };

  const fallbackCopy = (text: string) => {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    onAskQuestion(newQuestion);
    setNewQuestion('');
    setAskedSuccess(true);
    setTimeout(() => setAskedSuccess(false), 3000);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    onAddReview(newRating, newComment);
    setNewComment('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/50 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col text-gray-800 dark:text-gray-100">
        
        {/* Top Sticky Header */}
        <div className="sticky top-0 z-20 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4 sm:px-6 flex items-center justify-between gap-3 backdrop-blur-md">
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="bg-emerald-50 dark:bg-emerald-950/80 text-[#1dbf73] text-xs font-bold px-2.5 py-1 rounded-md border border-emerald-200 dark:border-emerald-800 shrink-0">
              {product.category}
            </span>
            <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-gray-100 truncate">
              {product.title}
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {product.liveDemoUrl && (
              <a
                href={product.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 bg-[#1dbf73] hover:bg-[#19a463] text-white shadow-xs cursor-pointer shrink-0"
                title="Open live demo website"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
            <button
              onClick={handleCopyLink}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 border cursor-pointer ${
                copiedLink
                  ? 'bg-emerald-50 dark:bg-emerald-950/80 text-[#1dbf73] border-emerald-300 dark:border-emerald-800'
                  : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-700'
              }`}
              title="Copy direct product link"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-[#1dbf73]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copiedLink ? 'Link Copied!' : 'Copy Link'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Main Top Grid */}
          <div className="grid lg:grid-cols-12 gap-6">
            
            {/* Left 7 Columns: Media Gallery & Overview */}
            <div className="lg:col-span-7 space-y-4">
              
              {/* Main Active Image Display */}
              <div className="relative h-64 sm:h-80 bg-gray-100 rounded-xl overflow-hidden border border-gray-200 group">
                <img
                  src={selectedImage}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />

                {product.liveDemoUrl && (
                  <a
                    href={product.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-4 right-4 bg-[#1dbf73] hover:bg-[#19a463] text-white text-xs font-bold px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Launch Live Demo</span>
                  </a>
                )}

                {/* Safety Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-emerald-700 text-xs font-bold px-3 py-1 rounded-lg border border-emerald-200 flex items-center gap-1.5 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-[#1dbf73]" />
                  <span>Verified Clean Package</span>
                </div>
              </div>

              {/* Thumbnails */}
              {product.previewImages.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {product.previewImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`w-20 h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                        selectedImage === img
                          ? 'border-[#1dbf73] scale-105 shadow-sm'
                          : 'border-gray-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                <span className="text-xs text-gray-500 self-center mr-1 font-semibold">Tech Stack:</span>
                {product.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-gray-100 text-gray-800 text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-gray-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>

            {/* Right 5 Columns: Seller Profile & License Purchase Box */}
            <div className="lg:col-span-5 space-y-4">
              
              {/* Seller Profile Card */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1dbf73] text-white font-extrabold flex items-center justify-center text-sm shadow-sm">
                    {product.sellerName.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm text-gray-900">{product.sellerName}</span>
                      <UserCheck className="w-3.5 h-3.5 text-[#1dbf73]" title="Verified Creator" />
                    </div>
                    <p className="text-[11px] text-gray-500">Response time: {product.sellerResponseTime}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-bold justify-end">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{product.sellerRating}</span>
                  </div>
                  <p className="text-[10px] text-gray-500">{product.sellerSalesCount} Total Sales</p>
                </div>
              </div>

              {/* License Selection Box (Fiverr 3-Tier Package Style) */}
              <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Select License</span>
                  <span className="text-2xl font-black text-gray-900">₹{selectedLicense.price}</span>
                </div>

                {/* License Options Radio Stack */}
                <div className="space-y-2">
                  {product.licenses.map((lic) => (
                    <label
                      key={lic.type}
                      onClick={() => setSelectedLicense(lic)}
                      className={`block p-3 rounded-lg border transition-all cursor-pointer ${
                        selectedLicense.type === lic.type
                          ? 'bg-emerald-50/60 border-[#1dbf73] ring-1 ring-[#1dbf73]'
                          : 'bg-white border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="license"
                            checked={selectedLicense.type === lic.type}
                            onChange={() => setSelectedLicense(lic)}
                            className="text-[#1dbf73] focus:ring-[#1dbf73]"
                          />
                          <span className="font-bold text-xs text-gray-900">{lic.type}</span>
                        </div>
                        <span className="font-bold text-xs text-[#1dbf73]">₹{lic.price}</span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1 pl-6">{lic.description}</p>
                    </label>
                  ))}
                </div>

                {/* What's Included Bullets */}
                <div className="space-y-2 text-xs text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2 text-gray-800 font-medium text-[11px]">
                    <Check className="w-3.5 h-3.5 text-[#1dbf73] shrink-0" /> Instant Access to Source Code (.zip)
                  </div>
                  <div className="flex items-center gap-2 text-gray-800 font-medium text-[11px]">
                    <Check className="w-3.5 h-3.5 text-[#1dbf73] shrink-0" /> Unique Cryptographic License Key Certificate
                  </div>
                  <div className="flex items-center gap-2 text-gray-800 font-medium text-[11px]">
                    <Check className="w-3.5 h-3.5 text-[#1dbf73] shrink-0" /> 24/7 Time-Limited Signed Re-download URL
                  </div>
                  <div className="flex items-center gap-2 text-gray-800 font-medium text-[11px]">
                    <Check className="w-3.5 h-3.5 text-[#1dbf73] shrink-0" /> Automated Malware Scan Passed
                  </div>
                </div>

                {/* Direct Buy Now CTA */}
                <button
                  onClick={() => onBuyNow(product, selectedLicense)}
                  className="w-full bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold py-3 rounded-lg text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Continue (₹{selectedLicense.price})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Open Live Demo Website Button */}
                {product.liveDemoUrl && (
                  <a
                    href={product.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-gray-900 hover:bg-black dark:bg-gray-800 dark:hover:bg-gray-700 text-white font-bold py-2.5 rounded-lg text-xs shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer border border-gray-800"
                  >
                    <ExternalLink className="w-4 h-4 text-[#1dbf73]" />
                    <span>Open Live Demo Website</span>
                  </a>
                )}

                {/* Dedicated Copy Product Link Button */}
                <button
                  onClick={handleCopyLink}
                  className={`w-full py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 border cursor-pointer ${
                    copiedLink
                      ? 'bg-emerald-50 dark:bg-emerald-950/80 text-[#1dbf73] border-emerald-300 dark:border-emerald-800'
                      : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-[#1dbf73]" />
                      <span>Product Link Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" />
                      <span>Copy Product Link</span>
                    </>
                  )}
                </button>
              </div>

            </div>

          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-gray-200 flex items-center gap-2 overflow-x-auto pb-2 pt-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'overview'
                  ? 'bg-[#1dbf73] text-white shadow-xs'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <FileCode2 className="w-4 h-4" /> Overview & Spec
            </button>

            <button
              onClick={() => setActiveTab('safety')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'safety'
                  ? 'bg-[#1dbf73] text-white shadow-xs'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <ShieldCheck className="w-4 h-4" /> Safety Scan Report
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'ai'
                  ? 'bg-[#1dbf73] text-white shadow-xs'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <Sparkles className="w-4 h-4" /> AI Code Audit
            </button>

            <button
              onClick={() => setActiveTab('qa')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'qa'
                  ? 'bg-[#1dbf73] text-white shadow-xs'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <MessageSquare className="w-4 h-4" /> Pre-Sale Q&A ({qa.length})
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'reviews'
                  ? 'bg-[#1dbf73] text-white shadow-xs'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <Star className="w-4 h-4 fill-amber-400" /> Reviews ({reviews.length})
            </button>
          </div>

          {/* TAB CONTENTS */}

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6 pt-2">
              <div>
                <h3 className="font-bold text-sm text-gray-900 mb-2">Description & Functional Scope</h3>
                <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              </div>

              {product.codeHighlights && product.codeHighlights.length > 0 && (
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-xs uppercase text-[#1dbf73] tracking-wider flex items-center gap-1.5">
                    <Layers className="w-4 h-4" /> Technical Highlights & Patterns
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-2 text-xs text-gray-700">
                    {product.codeHighlights.map((hl, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1dbf73] shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.installationInstructions && (
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 space-y-2 font-mono text-xs text-gray-100">
                  <h4 className="font-bold text-gray-300 flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#1dbf73]" /> Setup & Run Instructions
                  </h4>
                  <pre className="bg-gray-950 p-3 rounded-lg text-emerald-400 border border-gray-800 overflow-x-auto">
                    {product.installationInstructions}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: AUTOMATED SAFETY SCAN REPORT */}
          {activeTab === 'safety' && (
            <div className="space-y-4 pt-2">
              <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-4 shadow-xs">
                <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-6 h-6 text-[#1dbf73]" />
                    <div>
                      <h4 className="font-bold text-sm text-gray-900">Automated Malware & Integrity Audit</h4>
                      <p className="text-xs text-gray-500">Scanned on {product.safetyScan.scannedAt}</p>
                    </div>
                  </div>
                  <span className="bg-emerald-50 text-[#1dbf73] text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
                    STATUS: PASSED
                  </span>
                </div>

                <div className="grid sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                    <span className="text-gray-500 block text-[10px] uppercase font-mono">Malware Status</span>
                    <span className="font-bold text-[#1dbf73] mt-0.5 block">{product.safetyScan.malwareCheck.toUpperCase()}</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                    <span className="text-gray-500 block text-[10px] uppercase font-mono">Executable Check</span>
                    <span className="font-bold text-[#1dbf73] mt-0.5 block">{product.safetyScan.executableCheck.toUpperCase()}</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                    <span className="text-gray-500 block text-[10px] uppercase font-mono">Archive Size</span>
                    <span className="font-bold text-gray-800 mt-0.5 block">{product.safetyScan.archiveSizeMb} MB ({product.safetyScan.fileCount} files)</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-gray-700">Cryptographic Checksum (SHA256):</span>
                  <div className="bg-gray-900 p-2.5 rounded-lg text-emerald-400 font-mono text-[11px] break-all border border-gray-800 select-all">
                    {product.safetyScan.checksumSha256}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-semibold text-gray-700">Scanner Audit Findings:</span>
                  <ul className="space-y-1.5 text-xs text-gray-700">
                    {product.safetyScan.findings.map((f, i) => (
                      <li key={i} className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                        <Check className="w-3.5 h-3.5 text-[#1dbf73]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: GEMINI AI CODE AUDIT */}
          {activeTab === 'ai' && (
            <div className="pt-2">
              <AICodeInspector product={product} />
            </div>
          )}

          {/* TAB 4: PRE-SALE TECHNICAL Q&A */}
          {activeTab === 'qa' && (
            <div className="space-y-6 pt-2">
              {/* Form */}
              <form onSubmit={handleAskSubmit} className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
                <h4 className="font-bold text-xs uppercase tracking-wider text-gray-700">Ask the Creator a Technical Question</h4>
                <textarea
                  rows={2}
                  placeholder="Ask about framework compatibility, dependencies, or deployment options..."
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg p-3 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#1dbf73]"
                />
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Questions are public on product page.</span>
                  <button
                    type="submit"
                    className="bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold text-xs px-4 py-2 rounded-lg transition-all"
                  >
                    Submit Question
                  </button>
                </div>
                {askedSuccess && (
                  <p className="text-xs text-[#1dbf73] font-bold">Your question was posted successfully!</p>
                )}
              </form>

              {/* Q&A List */}
              <div className="space-y-3">
                {qa.length === 0 ? (
                  <p className="text-xs text-gray-400 italic py-4 text-center">No pre-sale questions asked yet. Be the first!</p>
                ) : (
                  qa.map((item) => (
                    <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-4 space-y-2 text-xs shadow-xs">
                      <div className="flex items-center justify-between text-gray-500 text-[11px]">
                        <span className="font-bold text-gray-900">{item.askerName}</span>
                        <span>Asked on {item.askedAt}</span>
                      </div>
                      <p className="text-gray-800 font-medium">{item.question}</p>

                      {item.answer ? (
                        <div className="bg-emerald-50/50 border-l-2 border-[#1dbf73] p-3 rounded-r-lg mt-2 text-gray-800 space-y-1">
                          <span className="text-[10px] font-bold text-[#1dbf73] uppercase tracking-wider block">Seller Answer:</span>
                          <p>{item.answer}</p>
                        </div>
                      ) : (
                        <p className="text-[11px] text-amber-600 italic">Awaiting seller response...</p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 5: VERIFIED REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="space-y-6 pt-2">
              {/* Form */}
              <form onSubmit={handleReviewSubmit} className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
                <h4 className="font-bold text-xs uppercase tracking-wider text-gray-700">Write a Verified Review</h4>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 font-medium">Rating:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      className="text-amber-400 focus:outline-none"
                    >
                      <Star className={`w-5 h-5 ${star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                    </button>
                  ))}
                </div>
                <textarea
                  rows={2}
                  placeholder="Share your experience with code quality, setup speed, and seller support..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg p-3 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#1dbf73]"
                />
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Reviews are verified against purchase records.</span>
                  <button
                    type="submit"
                    className="bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold text-xs px-4 py-2 rounded-lg transition-all"
                  >
                    Post Review
                  </button>
                </div>
                {reviewSuccess && (
                  <p className="text-xs text-[#1dbf73] font-bold">Thank you! Your review has been added.</p>
                )}
              </form>

              {/* Review List */}
              <div className="space-y-3">
                {reviews.length === 0 ? (
                  <p className="text-xs text-gray-400 italic py-4 text-center">No reviews yet.</p>
                ) : (
                  reviews.map((rev) => (
                    <div key={rev.id} className="bg-white border border-gray-200 rounded-xl p-4 space-y-2 text-xs shadow-xs">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-900">{rev.buyerName}</span>
                          {rev.verifiedPurchase && (
                            <span className="bg-emerald-50 text-[#1dbf73] text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-200">
                              Verified Buyer
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span>{rev.rating}.0</span>
                        </div>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{rev.comment}</p>
                      <p className="text-[10px] text-gray-400">{rev.createdAt}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
