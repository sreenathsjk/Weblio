import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { ShieldAlert, ShieldCheck, CheckCircle2, RefreshCw, AlertTriangle, FileCode, Check, X } from 'lucide-react';

interface SafetyAuditQueueProps {
  products: Product[];
}

export const SafetyAuditQueue: React.FC<SafetyAuditQueueProps> = ({ products }) => {
  const [disputes, setDisputes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'scans' | 'disputes'>('scans');

  const fetchDisputes = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/disputes');
      const data = await res.json();
      if (res.ok && data.disputes) {
        setDisputes(data.disputes);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDisputes();
  }, []);

  const handleResolveDispute = async (id: string, action: 'refund' | 'reject') => {
    try {
      const res = await fetch(`/api/disputes/${id}/resolve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action })
      });
      if (res.ok) {
        fetchDisputes();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 flex items-center justify-between flex-wrap gap-4 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-emerald-50 text-[#1dbf73] text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1dbf73]" /> Platform Trust Center
            </span>
            <span className="text-xs text-gray-400">• Automated Safety Audit & Dispute Queue</span>
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 mt-1">Malware Scanner Logs & Buyer Disputes</h1>
          <p className="text-xs text-gray-500 mt-0.5">Every uploaded archive passes static bytecode analysis, dependency vulnerability checks, and SHA256 checksum validation before public release.</p>
        </div>

        <button
          onClick={fetchDisputes}
          className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-3.5 py-2 rounded-lg transition-all border border-gray-200 flex items-center gap-1.5"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#1dbf73] ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Queue</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 flex items-center gap-2">
        <button
          onClick={() => setActiveTab('scans')}
          className={`px-4 py-2 text-xs font-bold rounded-t-xl transition-all border-b-2 ${
            activeTab === 'scans'
              ? 'border-[#1dbf73] text-[#1dbf73] bg-white'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          Automated Safety Audits ({products.length})
        </button>

        <button
          onClick={() => setActiveTab('disputes')}
          className={`px-4 py-2 text-xs font-bold rounded-t-xl transition-all border-b-2 ${
            activeTab === 'disputes'
              ? 'border-[#1dbf73] text-[#1dbf73] bg-white'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          Buyer Dispute Claims ({disputes.length})
        </button>
      </div>

      {/* TAB 1: SAFETY SCANS LIST */}
      {activeTab === 'scans' && (
        <div className="space-y-4">
          {products.map((p) => (
            <div key={p.id} className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3 shadow-xs">
              <div className="flex items-center justify-between flex-wrap gap-2 pb-2 border-b border-gray-200">
                <div>
                  <h3 className="font-bold text-sm text-gray-900">{p.title}</h3>
                  <p className="text-xs text-gray-500">File: <span className="font-mono text-[#1dbf73] font-bold">{p.uploadedFileName}</span> ({p.fileSizeMb} MB)</p>
                </div>
                <span className="bg-emerald-50 text-[#1dbf73] text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1dbf73]" /> PASSED SAFETY AUDIT
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="space-y-1 bg-gray-50 p-3 rounded-xl border border-gray-200 font-mono">
                  <span className="text-gray-400 text-[10px] uppercase block">SHA256 Checksum</span>
                  <p className="text-[#1dbf73] font-bold text-[11px] break-all">{p.safetyScan.checksumSha256}</p>
                </div>

                <div className="space-y-1 bg-gray-50 p-3 rounded-xl border border-gray-200">
                  <span className="text-gray-400 text-[10px] uppercase font-mono block">Detected Package Files ({p.safetyScan.fileCount})</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {p.safetyScan.detectedFiles.map((f, i) => (
                      <span key={i} className="bg-white text-gray-700 px-2 py-0.5 rounded text-[10px] font-mono border border-gray-200 shadow-2xs">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 text-xs space-y-1">
                <span className="font-bold text-gray-800 block">Scanner Check Findings:</span>
                <ul className="space-y-1 text-gray-600">
                  {p.safetyScan.findings.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#1dbf73] shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: DISPUTES QUEUE */}
      {activeTab === 'disputes' && (
        <div className="space-y-4">
          {disputes.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-gray-500 shadow-xs">
              <ShieldCheck className="w-10 h-10 text-[#1dbf73] mx-auto mb-2" />
              <p className="text-sm font-bold text-gray-800">No Open Buyer Disputes</p>
              <p className="text-xs text-gray-500">All direct sales are running smoothly with clean download delivery.</p>
            </div>
          ) : (
            disputes.map((d) => (
              <div key={d.id} className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3 text-xs shadow-xs">
                <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                  <div>
                    <span className="font-bold text-gray-900 block">Claim #{d.id} • Order #{d.orderId}</span>
                    <span className="text-gray-500">Buyer: {d.buyerEmail} • Submitted {d.createdAt}</span>
                  </div>
                  <span className={`font-bold px-2.5 py-1 rounded text-[11px] uppercase ${
                    d.status === 'pending' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {d.status}
                  </span>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200">
                  <span className="font-bold text-amber-800 block mb-1">Claim Reason:</span>
                  <p className="text-gray-800">{d.reason}</p>
                </div>

                {d.status === 'pending' && (
                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      onClick={() => handleResolveDispute(d.id, 'reject')}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1.5 rounded-lg font-bold"
                    >
                      Reject Claim
                    </button>
                    <button
                      onClick={() => handleResolveDispute(d.id, 'refund')}
                      className="bg-rose-600 hover:bg-rose-500 text-white px-3 py-1.5 rounded-lg font-bold"
                    >
                      Approve Refund
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
};
