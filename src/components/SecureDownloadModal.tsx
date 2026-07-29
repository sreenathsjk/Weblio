import React, { useState } from 'react';
import { Order } from '../types';
import { 
  X, CheckCircle2, Copy, Download, Key, ShieldCheck, Clock, FileText, 
  AlertCircle, History, ExternalLink, HelpCircle
} from 'lucide-react';

interface SecureDownloadModalProps {
  order: Order;
  onClose: () => void;
  onRequestDispute?: (orderId: string) => void;
}

export const SecureDownloadModal: React.FC<SecureDownloadModalProps> = ({
  order,
  onClose,
  onRequestDispute,
}) => {
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [disputeOpen, setDisputeOpen] = useState(false);
  const [disputeReason, setDisputeReason] = useState('');
  const [disputeSuccess, setDisputeSuccess] = useState(false);

  const downloadUrl = `${window.location.origin}/api/download/${order.downloadToken}`;

  const copyLicenseKey = () => {
    navigator.clipboard.writeText(order.licenseKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2500);
  };

  const copySignedUrl = () => {
    navigator.clipboard.writeText(downloadUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2500);
  };

  const handleDisputeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!disputeReason.trim()) return;

    try {
      const res = await fetch('/api/disputes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: order.id,
          buyerEmail: order.buyerEmail,
          reason: disputeReason,
        }),
      });

      if (res.ok) {
        setDisputeSuccess(true);
        if (onRequestDispute) onRequestDispute(order.id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-gray-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden my-auto">
        
        {/* Success Header */}
        <div className="bg-white border-b border-gray-200 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#1dbf73] border border-emerald-200 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-[#1dbf73]" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-gray-900">Purchase Confirmed & Delivered</h3>
              <p className="text-xs text-gray-500">Order #{order.id} • {order.productTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          
          {/* License Key & License Summary Card */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                <Key className="w-4 h-4 text-[#1dbf73]" /> Unique Commercial License Key
              </span>
              <span className="bg-emerald-50 text-[#1dbf73] text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
                {order.licenseType}
              </span>
            </div>

            <div className="flex items-center gap-2 bg-white p-3 rounded-lg border border-gray-200 font-mono text-sm font-bold text-[#1dbf73] shadow-2xs">
              <span className="flex-1 tracking-wider truncate">{order.licenseKey}</span>
              <button
                onClick={copyLicenseKey}
                className="bg-[#1dbf73] hover:bg-[#19a463] text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 shrink-0"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedKey ? 'Copied!' : 'Copy Key'}</span>
              </button>
            </div>

            {/* Visual License Summary Indicator */}
            <div className="bg-white border border-gray-200 rounded-xl p-3.5 text-xs space-y-2 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#1dbf73]" />
                  <span>Purchased License Summary Rights:</span>
                </span>
                <span className="text-[10px] text-[#1dbf73] font-bold uppercase bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Verified Active
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-2 pt-1 text-[11px] text-gray-700">
                <div className="flex items-start gap-1.5 bg-gray-50 p-2 rounded-lg border border-gray-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1dbf73] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-900 block">Scope of Usage</span>
                    <span className="text-gray-500">
                      {order.licenseType.toLowerCase().includes('extended') 
                        ? 'Unlimited client/commercial projects & SaaS apps' 
                        : order.licenseType.toLowerCase().includes('resell')
                        ? 'Unrestricted branding, reselling & redistribution'
                        : 'Single personal or commercial end-project'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-1.5 bg-gray-50 p-2 rounded-lg border border-gray-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1dbf73] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-900 block">Source Code Rights</span>
                    <span className="text-gray-500">100% full uncompiled source code & setup docs</span>
                  </div>
                </div>

                <div className="flex items-start gap-1.5 bg-gray-50 p-2 rounded-lg border border-gray-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1dbf73] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-900 block">Redistribution Terms</span>
                    <span className="text-gray-500">
                      {order.licenseType.toLowerCase().includes('resell')
                        ? 'Full rights to re-license or bundle'
                        : 'Raw source redistribution or reselling strictly prohibited'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-1.5 bg-gray-50 p-2 rounded-lg border border-gray-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1dbf73] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-900 block">Verification & Audit</span>
                    <span className="text-gray-500">Cryptographically signed key bound to {order.buyerEmail}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Download Action Box */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-gray-800">
              <span className="font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#1dbf73]" /> Signed Time-Limited Download Delivery
              </span>
              <span className="text-[11px] text-gray-500">
                Used: {order.downloadCount} / {order.maxDownloadsAllowed} downloads
              </span>
            </div>

            {/* Download Button */}
            <a
              href={downloadUrl}
              download
              className="w-full bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold py-3.5 rounded-xl text-sm shadow-xs transition-all flex items-center justify-center gap-2 text-center"
            >
              <Download className="w-4 h-4" />
              <span>Download Source Code Package (.zip)</span>
            </a>

            {/* Signed URL Copy Box */}
            <div className="pt-1">
              <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1">
                <span>Direct Signed Tokenized Link</span>
                <button
                  onClick={copySignedUrl}
                  className="text-[#1dbf73] font-bold hover:underline flex items-center gap-1"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedUrl ? 'Copied Link!' : 'Copy Link'}</span>
                </button>
              </div>
              <input
                type="text"
                readOnly
                value={downloadUrl}
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-[11px] text-gray-600 font-mono truncate"
              />
            </div>
          </div>

          {/* Download History Log (Anti-Piracy Audit) */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                <History className="w-3.5 h-3.5 text-[#1dbf73]" /> Download Audit & Anti-Piracy Log
              </span>
              <span className="text-[10px] text-gray-500">Bound to {order.buyerEmail}</span>
            </div>

            {order.downloadLogs.length === 0 ? (
              <p className="text-[11px] text-gray-500 italic">No download attempts recorded yet. Click above to download.</p>
            ) : (
              <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                {order.downloadLogs.map((log, i) => (
                  <div key={i} className="flex items-center justify-between bg-white p-2 rounded-lg text-[11px] font-mono border border-gray-200 text-gray-600">
                    <span>{log.downloadedAt}</span>
                    <span>IP: {log.ipAddress}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Dispute & Refund Request Toggle */}
          <div className="border-t border-gray-200 pt-3 flex items-center justify-between text-xs">
            <span className="text-gray-500">Encountered an issue with the code?</span>
            <button
              onClick={() => setDisputeOpen(!disputeOpen)}
              className="text-amber-700 hover:text-amber-800 font-bold flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{disputeOpen ? 'Cancel Dispute' : 'File Refund Dispute'}</span>
            </button>
          </div>

          {/* Dispute Form */}
          {disputeOpen && (
            <form onSubmit={handleDisputeSubmit} className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-3 text-xs">
              <h4 className="font-bold text-amber-900 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-700" /> Weblio Buyer Protection & Dispute Desk
              </h4>
              <p className="text-gray-700 text-[11px]">
                Disputes are queued for automated file inspection and seller review. Payout funds are held in escrow during open disputes.
              </p>
              <textarea
                rows={2}
                placeholder="Explain the technical defect, missing contents, or discrepancy..."
                value={disputeReason}
                onChange={(e) => setDisputeReason(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg p-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#1dbf73]"
              />
              <button
                type="submit"
                className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-4 py-2 rounded-lg transition-all"
              >
                Submit Claim to Dispute Queue
              </button>

              {disputeSuccess && (
                <p className="text-[#1dbf73] text-xs font-bold">Dispute submitted! An admin will inspect the archive logs.</p>
              )}
            </form>
          )}

        </div>

      </div>
    </div>
  );
};
