import React, { useState } from 'react';
import { 
  X, ShieldCheck, Lock, Mail, User as UserIcon, Code2, 
  CheckCircle2, Sparkles, ArrowRight, Store, ShoppingBag, AlertCircle
} from 'lucide-react';
import { User, UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: User) => void;
  initialMode?: 'login' | 'signup';
  initialRole?: UserRole;
  noticeMessage?: string;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onAuthSuccess,
  initialMode = 'signup',
  initialRole = 'seller',
  noticeMessage
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [role, setRole] = useState<UserRole>(initialRole);

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');

  // UI state
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      if (mode === 'signup') {
        const res = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            password,
            role,
            username: username || email.split('@')[0],
            bio
          })
        });

        const data = await res.json();
        if (res.ok && data.user) {
          localStorage.setItem('weblio_user', JSON.stringify(data.user));
          onAuthSuccess(data.user);
          onClose();
        } else {
          setErrorMessage(data.error || 'Failed to register account.');
        }
      } else {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });

        const data = await res.json();
        if (res.ok && data.user) {
          localStorage.setItem('weblio_user', JSON.stringify(data.user));
          onAuthSuccess(data.user);
          onClose();
        } else {
          setErrorMessage(data.error || 'Invalid email or password.');
        }
      }
    } catch (err) {
      setErrorMessage('Network error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 max-w-lg w-full overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header Banner */}
        <div className="bg-black text-white p-6 relative overflow-hidden border-b border-gray-800">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#1dbf73]/20 rounded-full blur-2xl pointer-events-none" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="font-extrabold text-xl tracking-tight text-white font-sans">
              Weblio<span className="text-[#1dbf73] font-black text-2xl">.</span>
            </span>
            <span className="bg-[#1dbf73] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              {mode === 'signup' ? 'Join Marketplace' : 'Seller & Buyer Portal'}
            </span>
          </div>

          <h2 className="text-xl font-bold text-white tracking-tight">
            {mode === 'signup' 
              ? (role === 'seller' ? 'Create Seller Account to List Code' : 'Create Buyer Account') 
              : 'Log in to Weblio'}
          </h2>
          <p className="text-xs text-emerald-100/90 mt-1">
            {mode === 'signup'
              ? 'Join thousands of developers buying & selling verified source code'
              : 'Access your seller listings, purchases, and developer studio'}
          </p>
        </div>

        {/* Notice Message if redirected from List Product */}
        {noticeMessage && (
          <div className="bg-emerald-50 border-b border-emerald-200 px-6 py-3 flex items-start gap-2 text-xs text-emerald-900 font-medium">
            <ShieldCheck className="w-4 h-4 text-[#1dbf73] shrink-0 mt-0.5" />
            <span>{noticeMessage}</span>
          </div>
        )}

        {/* Mode Toggle Tabs */}
        <div className="flex border-b border-gray-200 bg-gray-50/50">
          <button
            onClick={() => { setMode('signup'); setErrorMessage(null); }}
            className={`flex-1 py-3 text-xs font-bold text-center transition-all border-b-2 ${
              mode === 'signup'
                ? 'border-[#1dbf73] text-[#1dbf73] bg-white'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            Create New Account
          </button>
          <button
            onClick={() => { setMode('login'); setErrorMessage(null); }}
            className={`flex-1 py-3 text-xs font-bold text-center transition-all border-b-2 ${
              mode === 'login'
                ? 'border-[#1dbf73] text-[#1dbf73] bg-white'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            Log In
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">

          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* SIGNUP SPECIFIC: ROLE SELECTOR */}
          {mode === 'signup' && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-700">Account Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('seller')}
                  className={`p-3 rounded-xl border text-left transition-all relative ${
                    role === 'seller'
                      ? 'border-[#1dbf73] bg-emerald-50/50 ring-2 ring-[#1dbf73]/20'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <Store className={`w-4 h-4 ${role === 'seller' ? 'text-[#1dbf73]' : 'text-gray-500'}`} />
                    {role === 'seller' && <CheckCircle2 className="w-4 h-4 text-[#1dbf73]" />}
                  </div>
                  <div className="font-extrabold text-xs text-gray-900">Seller Account</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">List & sell source code, web apps, tools</div>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('buyer')}
                  className={`p-3 rounded-xl border text-left transition-all relative ${
                    role === 'buyer'
                      ? 'border-[#1dbf73] bg-emerald-50/50 ring-2 ring-[#1dbf73]/20'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <ShoppingBag className={`w-4 h-4 ${role === 'buyer' ? 'text-[#1dbf73]' : 'text-gray-500'}`} />
                    {role === 'buyer' && <CheckCircle2 className="w-4 h-4 text-[#1dbf73]" />}
                  </div>
                  <div className="font-extrabold text-xs text-gray-900">Buyer Account</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">Purchase, license & download code</div>
                </button>
              </div>
            </div>
          )}

          {/* FULL NAME (SIGNUP ONLY) */}
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Full Name or Studio Name</label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={role === 'seller' ? 'e.g. Alex Rivers / Apex Code Labs' : 'e.g. David Kim'}
                  className="w-full pl-9 pr-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#1dbf73] focus:ring-1 focus:ring-[#1dbf73]"
                />
              </div>
            </div>
          )}

          {/* EMAIL */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@company.com"
                className="w-full pl-9 pr-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#1dbf73] focus:ring-1 focus:ring-[#1dbf73]"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#1dbf73] focus:ring-1 focus:ring-[#1dbf73]"
              />
            </div>
          </div>

          {/* BIO / STUDIO DETAILS (SIGNUP SELLER ONLY) */}
          {mode === 'signup' && role === 'seller' && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Seller Studio Tagline / Tech Stack Focus</label>
              <input
                type="text"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="e.g. Full-Stack Next.js 15 & Python AI Engineer"
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#1dbf73]"
              />
            </div>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold py-2.5 rounded-lg text-xs transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-60"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>{mode === 'signup' ? (role === 'seller' ? 'Register as Seller & List Code' : 'Create Buyer Account') : 'Log In to Studio'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

        </form>

      </div>
    </div>
  );
};
