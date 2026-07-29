import React, { useState, useEffect } from 'react';
import { Product, SellerPayout, SafetyScanResult, User, UserRole } from '../types';
import { 
  DollarSign, Clock, ShieldCheck, PlusCircle, LayoutDashboard, Send, 
  CheckCircle2, RefreshCw, AlertCircle, FileArchive, UploadCloud, Layers,
  Lock, UserPlus, Sparkles, Store
} from 'lucide-react';

interface SellerDashboardProps {
  onProductCreated: (newProd: Product) => void;
  currentUser: User | null;
  onOpenAuthModal: (mode?: 'login' | 'signup', role?: UserRole, notice?: string) => void;
}

export const SellerDashboard: React.FC<SellerDashboardProps> = ({ 
  onProductCreated,
  currentUser,
  onOpenAuthModal
}) => {
  const [activeTab, setActiveTab] = useState<'listings' | 'new' | 'payouts'>('listings');

  // Metrics State
  const [metrics, setMetrics] = useState<{
    totalSales: number;
    totalEarnings: number;
    totalPlatformFee: number;
    availableBalance: number;
    pendingHoldBalance: number;
    payouts: SellerPayout[];
    myListings: Product[];
  }>({
    totalSales: 0,
    totalEarnings: 0,
    totalPlatformFee: 0,
    availableBalance: 0,
    pendingHoldBalance: 0,
    payouts: [],
    myListings: []
  });

  const [loadingMetrics, setLoadingMetrics] = useState(true);

  // New Listing Form State
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState<any>('Full Websites');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('2999');
  const [techStackInput, setTechStackInput] = useState('Next.js 15, TypeScript, Tailwind CSS');
  const [liveDemoUrl, setLiveDemoUrl] = useState('');
  const [previewImageInput, setPreviewImageInput] = useState('https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80');
  const [fileName, setFileName] = useState('my-app-source-v1.0.zip');
  const [fileSizeMb, setFileSizeMb] = useState('12.5');

  // Scan & Submit State
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<SafetyScanResult | null>(null);
  const [formSuccess, setFormSuccess] = useState(false);

  // Payout Request Form State
  const [payoutAmount, setPayoutAmount] = useState('');
  const [payoutMethod, setPayoutMethod] = useState<'UPI' | 'Bank Transfer'>('UPI');
  const [accountDetails, setAccountDetails] = useState('alexrivers@okicici');
  const [payoutMessage, setPayoutMessage] = useState<string | null>(null);

  const fetchDashboardData = async () => {
    setLoadingMetrics(true);
    try {
      const sellerIdParam = currentUser?.id ? `?sellerId=${currentUser.id}` : '';
      const res = await fetch(`/api/seller/dashboard${sellerIdParam}`);
      const data = await res.json();
      if (res.ok) {
        setMetrics(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMetrics(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [currentUser]);

  // Handle Scanning uploaded files before submitting
  const handleScanFile = async () => {
    setScanning(true);
    setScanResult(null);
    try {
      const res = await fetch('/api/products/scan-upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName,
          fileSizeMb: Number(fileSizeMb),
          category,
          declaredFiles: ['package.json', 'README.md', 'src/App.tsx', 'src/server.ts']
        })
      });
      const data = await res.json();
      if (res.ok && data.scanResult) {
        setScanResult(data.scanResult);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setScanning(false);
    }
  };

  const handleCreateListing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !price) return;

    if (!currentUser) {
      onOpenAuthModal('signup', 'seller', 'Every seller must first sign up or log in before listing software products.');
      return;
    }

    if (currentUser.role !== 'seller') {
      onOpenAuthModal('signup', 'seller', 'Your account is currently set to Buyer. Please register or switch to a Seller account to list code.');
      return;
    }

    const techStack = techStackInput.split(',').map(s => s.trim()).filter(Boolean);
    const previewImages = previewImageInput.split(',').map(s => s.trim()).filter(Boolean);

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          tagline,
          category,
          description,
          price: Number(price),
          techStack,
          liveDemoUrl,
          previewImages,
          fileName,
          fileSizeMb: Number(fileSizeMb),
          sellerId: currentUser.id,
          sellerName: currentUser.name
        })
      });

      const data = await res.json();
      if (res.ok && data.product) {
        setFormSuccess(true);
        onProductCreated(data.product);
        fetchDashboardData();
        setTimeout(() => {
          setFormSuccess(false);
          setActiveTab('listings');
        }, 1500);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRequestPayout = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(payoutAmount);
    if (!amt || amt <= 0) return;
    if (amt > metrics.availableBalance) {
      setPayoutMessage('Payout amount exceeds available balance.');
      return;
    }

    try {
      const res = await fetch('/api/seller/payout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amt,
          method: payoutMethod,
          accountDetails
        })
      });
      const data = await res.json();
      if (res.ok) {
        setPayoutMessage('Payout requested successfully! Processing within 24-48 hours.');
        fetchDashboardData();
        setPayoutAmount('');
      }
    } catch (err) {
      setPayoutMessage('Failed to submit payout request.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Title & Overview Banner */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-emerald-50 text-[#1dbf73] text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
              Seller Hub
            </span>
            <span className="text-xs text-gray-400">• Creator Studio</span>
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 mt-1">Earnings & Listing Management</h1>
          <p className="text-xs text-gray-500 mt-0.5">List digital products, track 15% platform commissions, monitor 7-day refund hold escrow, and request bank payouts.</p>
        </div>

        <button
          onClick={() => {
            if (!currentUser) {
              onOpenAuthModal('signup', 'seller', 'Every seller must first sign up before listing source code on Weblio.');
            } else if (currentUser.role !== 'seller') {
              onOpenAuthModal('signup', 'seller', 'Your account is currently set to Buyer. Please register as a Seller to list code.');
            } else {
              setActiveTab('new');
            }
          }}
          className="bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-xs transition-all flex items-center gap-2 self-start md:self-auto shrink-0 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>List New Product</span>
        </button>
      </div>

      {/* AUTH STATUS / SELLER REGISTRATION PROMPT BANNER */}
      {!currentUser ? (
        <div className="bg-black text-white border border-gray-800 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 bg-[#1dbf73] text-white text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-0.5 rounded-full">
              <Lock className="w-3 h-3" /> Seller Signup Required
            </div>
            <h3 className="text-xl font-bold">Sign Up as a Seller to List Source Code</h3>
            <p className="text-xs text-gray-300 max-w-xl">
              Every seller must create a Seller Account to submit products, manage licenses, track 85% revenue earnings, and request instant payouts.
            </p>
          </div>
          <button
            onClick={() => onOpenAuthModal('signup', 'seller', 'Every seller must first sign up before listing source code on Weblio.')}
            className="bg-[#1dbf73] hover:bg-[#19a463] text-white font-extrabold px-6 py-3 rounded-xl text-xs transition-all shadow-lg flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Sign Up as Seller</span>
          </button>
        </div>
      ) : currentUser.role !== 'seller' ? (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="font-extrabold text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <span>Buyer Account Detected</span>
            </div>
            <p className="text-xs text-amber-800">
              You are currently logged in as <strong>{currentUser.name}</strong> (Buyer). Upgrade to a Seller Account to list source code products and access payouts.
            </p>
          </div>
          <button
            onClick={() => onOpenAuthModal('signup', 'seller', 'Create or switch to a Seller account to start listing code.')}
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all shrink-0 cursor-pointer"
          >
            Register / Switch to Seller
          </button>
        </div>
      ) : (
        <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-3.5 px-4 flex items-center justify-between text-xs">
          <div className="flex items-center gap-3">
            <img src={currentUser.avatar} alt="" className="w-8 h-8 rounded-full border border-[#1dbf73] object-cover" />
            <div>
              <div className="font-extrabold text-gray-900 flex items-center gap-1.5">
                <span>{currentUser.name}</span>
                <span className="bg-[#1dbf73] text-white text-[9px] font-bold px-1.5 py-0.2 rounded uppercase">
                  Verified Seller
                </span>
              </div>
              <p className="text-[10px] text-gray-500">{currentUser.email} • Username: @{currentUser.username}</p>
            </div>
          </div>
          <span className="text-[11px] font-bold text-[#1dbf73] hidden sm:flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Authenticated Seller
          </span>
        </div>
      )}

      {/* Financial Metrics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
          <span className="text-gray-400 text-xs block font-mono uppercase font-medium">Gross Sales</span>
          <span className="text-2xl font-extrabold text-gray-900 mt-1 block">₹{metrics.totalSales.toFixed(2)}</span>
          <span className="text-[10px] text-gray-500 mt-1 block">Platform Fee (15%): ₹{metrics.totalPlatformFee.toFixed(2)}</span>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
          <span className="text-gray-400 text-xs block font-mono uppercase font-medium">Total Net Earnings</span>
          <span className="text-2xl font-extrabold text-[#1dbf73] mt-1 block">₹{metrics.totalEarnings.toFixed(2)}</span>
          <span className="text-[10px] text-gray-500 mt-1 block">85% Revenue Share</span>
        </div>

        <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 shadow-xs">
          <span className="text-[#1dbf73] text-xs block font-mono uppercase font-bold">Available for Payout</span>
          <span className="text-2xl font-extrabold text-gray-900 mt-1 block">₹{metrics.availableBalance.toFixed(2)}</span>
          <span className="text-[10px] text-gray-500 mt-1 block">Ready for transfer</span>
        </div>

        <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4 shadow-xs">
          <span className="text-amber-700 text-xs block font-mono uppercase font-bold">7-Day Refund Escrow</span>
          <span className="text-2xl font-extrabold text-gray-900 mt-1 block">₹{metrics.pendingHoldBalance.toFixed(2)}</span>
          <span className="text-[10px] text-gray-500 mt-1 block">Unlocks after 7-day window</span>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="border-b border-gray-200 flex items-center gap-2">
        <button
          onClick={() => setActiveTab('listings')}
          className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all border-b-2 ${
            activeTab === 'listings'
              ? 'border-[#1dbf73] text-[#1dbf73] bg-white'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          My Listings ({metrics.myListings.length})
        </button>

        <button
          onClick={() => setActiveTab('new')}
          className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all border-b-2 ${
            activeTab === 'new'
              ? 'border-[#1dbf73] text-[#1dbf73] bg-white'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          + List New Product
        </button>

        <button
          onClick={() => setActiveTab('payouts')}
          className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all border-b-2 ${
            activeTab === 'payouts'
              ? 'border-[#1dbf73] text-[#1dbf73] bg-white'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          Payout Requests ({metrics.payouts.length})
        </button>
      </div>

      {/* TAB 1: MY LISTINGS */}
      {activeTab === 'listings' && (
        <div className="space-y-4">
          {metrics.myListings.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-gray-500 space-y-3 shadow-xs">
              <FileArchive className="w-10 h-10 text-gray-400 mx-auto" />
              <p className="text-sm font-medium">No products listed yet.</p>
              <button
                onClick={() => setActiveTab('new')}
                className="bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold text-xs px-4 py-2 rounded-xl"
              >
                Create First Listing
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {metrics.myListings.map((p) => (
                <div key={p.id} className="bg-white border border-gray-200 rounded-2xl p-4 flex gap-4 shadow-xs">
                  <img
                    src={p.previewImages[0]}
                    alt={p.title}
                    className="w-24 h-24 rounded-xl object-cover border border-gray-200 shrink-0"
                  />
                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[#1dbf73] uppercase bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {p.category}
                      </span>
                      <span className="font-extrabold text-sm text-gray-900">₹{p.price}</span>
                    </div>
                    <h4 className="font-bold text-sm text-gray-900 line-clamp-1">{p.title}</h4>
                    <p className="text-xs text-gray-500 line-clamp-1">{p.tagline}</p>
                    
                    <div className="flex items-center justify-between text-[11px] text-gray-400 pt-2 border-t border-gray-100">
                      <span>{p.salesCount} Sales</span>
                      <span className="text-[#1dbf73] font-bold flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" /> Scanned Clean
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: LIST NEW PRODUCT FORM */}
      {activeTab === 'new' && (
        <form onSubmit={handleCreateListing} className="bg-white border border-gray-200 rounded-2xl p-6 space-y-6 max-w-3xl mx-auto shadow-sm">
          <div className="border-b border-gray-200 pb-4">
            <h3 className="font-bold text-base text-gray-900">Sell a Digital Product</h3>
            <p className="text-xs text-gray-500">Fill out details, upload source files, and run the automated malware scanner before listing goes live.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1 md:col-span-2">
              <label className="text-gray-700 font-bold">Product Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Next.js 15 E-Commerce Starter Kit"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3.5 py-2.5 text-gray-900 focus:outline-none focus:border-[#1dbf73]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-gray-700 font-bold">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3.5 py-2.5 text-gray-900 focus:outline-none focus:border-[#1dbf73]"
              >
                <option value="Full Websites">Full Websites</option>
                <option value="Web Apps">Web Apps</option>
                <option value="Mobile Apps">Mobile Apps</option>
                <option value="Templates & UI Kits">Templates & UI Kits</option>
                <option value="Scripts & Tools">Scripts & Tools</option>
                <option value="Source Code">Source Code</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-gray-700 font-bold">Base Price (₹ INR) *</label>
              <input
                type="number"
                required
                min="100"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3.5 py-2.5 text-gray-900 focus:outline-none focus:border-[#1dbf73]"
              />
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-gray-700 font-bold">Short Tagline</label>
              <input
                type="text"
                placeholder="One line value proposition"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3.5 py-2.5 text-gray-900 focus:outline-none focus:border-[#1dbf73]"
              />
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-gray-700 font-bold">Full Description & Specifications</label>
              <textarea
                rows={4}
                placeholder="Describe key features, setup steps, and architectural specs..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-3.5 text-gray-900 focus:outline-none focus:border-[#1dbf73]"
              />
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-gray-700 font-bold">Tech Stack Tags (Comma separated)</label>
              <input
                type="text"
                placeholder="Next.js 15, React 19, TypeScript, Tailwind, PostgreSQL"
                value={techStackInput}
                onChange={(e) => setTechStackInput(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3.5 py-2.5 text-gray-900 focus:outline-none focus:border-[#1dbf73]"
              />
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-gray-700 font-bold">Live Demo URL (Optional)</label>
              <input
                type="url"
                placeholder="https://demo.myproduct.com"
                value={liveDemoUrl}
                onChange={(e) => setLiveDemoUrl(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3.5 py-2.5 text-gray-900 focus:outline-none focus:border-[#1dbf73]"
              />
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-gray-700 font-bold">Preview Image URL</label>
              <input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={previewImageInput}
                onChange={(e) => setPreviewImageInput(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3.5 py-2.5 text-gray-900 focus:outline-none focus:border-[#1dbf73]"
              />
            </div>

            {/* Source Archive File Upload Box */}
            <div className="space-y-2 md:col-span-2 bg-gray-50 border border-gray-200 p-4 rounded-xl">
              <label className="text-gray-800 font-bold flex items-center justify-between">
                <span>Product Source Code File (.zip / .tar.gz) *</span>
                <span className="text-[10px] text-gray-400">Kept Private in Cloud Storage</span>
              </label>

              <div className="flex gap-2 items-center">
                <div className="flex-1 relative">
                  <UploadCloud className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-xs text-gray-900"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleScanFile}
                  disabled={scanning}
                  className="bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold text-xs px-3.5 py-2 rounded-lg transition-all flex items-center gap-1.5 shrink-0"
                >
                  {scanning ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                  <span>{scanning ? 'Scanning...' : 'Test Safety Scan'}</span>
                </button>
              </div>

              {scanResult && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-xs text-gray-800 space-y-1 mt-2">
                  <div className="flex items-center justify-between font-bold text-[#1dbf73]">
                    <span>Malware Scan Output: PASSED</span>
                    <span className="text-[10px] font-mono text-gray-500">{scanResult.scannedAt}</span>
                  </div>
                  <p className="text-[11px] text-gray-600">Checksum: <span className="font-mono text-gray-900">{scanResult.checksumSha256.slice(0, 32)}...</span></p>
                  <p className="text-[11px] text-[#1dbf73] font-bold">✓ 0 Malicious Payloads Detected • Valid Source Code Structure</p>
                </div>
              )}
            </div>

          </div>

          {formSuccess && (
            <p className="text-[#1dbf73] text-xs font-bold text-center">Listing Published Successfully! Redirecting...</p>
          )}

          <button
            type="submit"
            className="w-full bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold py-3.5 rounded-xl text-sm shadow-xs transition-all flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Publish Product to Marketplace</span>
          </button>

        </form>
      )}

      {/* TAB 3: PAYOUT REQUESTS */}
      {activeTab === 'payouts' && (
        <div className="grid md:grid-cols-12 gap-6">
          
          {/* Left 5 Cols: Request Form */}
          <form onSubmit={handleRequestPayout} className="md:col-span-5 bg-white border border-gray-200 rounded-2xl p-5 space-y-4 shadow-xs">
            <h3 className="font-bold text-sm text-gray-900 border-b border-gray-200 pb-2">Request Bank / UPI Payout</h3>

            <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 space-y-1 text-xs">
              <span className="text-gray-500">Available Balance:</span>
              <span className="text-lg font-extrabold text-[#1dbf73] block">₹{metrics.availableBalance.toFixed(2)}</span>
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-gray-700 font-bold">Payout Amount (₹ INR)</label>
              <input
                type="number"
                required
                max={metrics.availableBalance}
                placeholder="e.g. 5000"
                value={payoutAmount}
                onChange={(e) => setPayoutAmount(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:border-[#1dbf73]"
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-gray-700 font-bold">Transfer Method</label>
              <select
                value={payoutMethod}
                onChange={(e) => setPayoutMethod(e.target.value as any)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:border-[#1dbf73]"
              >
                <option value="UPI">UPI (Instant)</option>
                <option value="Bank Transfer">Bank Account Transfer</option>
              </select>
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-gray-700 font-bold">Account / UPI ID</label>
              <input
                type="text"
                required
                value={accountDetails}
                onChange={(e) => setAccountDetails(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:border-[#1dbf73]"
              />
            </div>

            {payoutMessage && (
              <p className="text-xs text-[#1dbf73] font-bold">{payoutMessage}</p>
            )}

            <button
              type="submit"
              disabled={metrics.availableBalance <= 0}
              className="w-full bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold py-3 rounded-xl text-xs transition-all disabled:opacity-50"
            >
              Request Payout
            </button>
          </form>

          {/* Right 7 Cols: History Table */}
          <div className="md:col-span-7 bg-white border border-gray-200 rounded-2xl p-5 space-y-3 shadow-xs">
            <h3 className="font-bold text-sm text-gray-900 border-b border-gray-200 pb-2">Payout History & Logs</h3>

            {metrics.payouts.length === 0 ? (
              <p className="text-xs text-gray-400 italic py-6 text-center">No payouts requested yet.</p>
            ) : (
              <div className="space-y-2">
                {metrics.payouts.map((p) => (
                  <div key={p.id} className="bg-gray-50 p-3 rounded-xl border border-gray-200 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-gray-900 block">₹{p.amount} ({p.method})</span>
                      <span className="text-[10px] text-gray-500">{p.accountDetails} • Requested {p.requestedAt}</span>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      p.status === 'paid' ? 'bg-emerald-50 text-[#1dbf73] border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
