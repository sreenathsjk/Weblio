import React, { useState, useEffect } from 'react';
import { Order } from '../types';
import { ShoppingBag, Download, Key, ShieldCheck, Copy, AlertCircle, ExternalLink, RefreshCw } from 'lucide-react';
import { SecureDownloadModal } from './SecureDownloadModal';

interface BuyerOrdersHubProps {
  onSelectOrderToDownload: (order: Order) => void;
}

export const BuyerOrdersHub: React.FC<BuyerOrdersHubProps> = ({ onSelectOrderToDownload }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (res.ok && data.orders) {
        setOrders(data.orders);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const copyKey = (key: string, id: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKeyId(id);
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 flex items-center justify-between flex-wrap gap-4 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-emerald-50 text-[#1dbf73] text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
              Buyer Library
            </span>
            <span className="text-xs text-gray-400">• Direct Licensed Downloads</span>
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 mt-1">My Purchased Code & License Keys</h1>
          <p className="text-xs text-gray-500 mt-0.5">Instant access to signed download URLs, unique cryptographic license keys, and order download history.</p>
        </div>

        <button
          onClick={fetchOrders}
          className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-3.5 py-2 rounded-lg transition-all border border-gray-200 flex items-center gap-1.5"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#1dbf73] ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Orders</span>
        </button>
      </div>

      {/* Orders List */}
      {orders.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center space-y-3 shadow-xs">
          <ShoppingBag className="w-12 h-12 text-[#1dbf73] mx-auto" />
          <h3 className="text-base font-bold text-gray-800">No Purchased Digital Products Yet</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">Browse the Weblio marketplace catalog and purchase templates, web apps, mobile apps, or scripts for instant delivery.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((ord) => (
            <div key={ord.id} className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4 shadow-xs">
              
              <div className="flex items-start justify-between flex-wrap gap-3 pb-3 border-b border-gray-200">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-[#1dbf73] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {ord.category}
                    </span>
                    <span className="text-xs text-gray-400">Order #{ord.id}</span>
                  </div>
                  <h3 className="font-bold text-base text-gray-900 mt-1">{ord.productTitle}</h3>
                  <p className="text-xs text-gray-500">Purchased on {ord.purchasedAt} • {ord.paymentMethod}</p>
                </div>

                <div className="text-right">
                  <span className="font-extrabold text-base text-gray-900 block">₹{ord.amountPaid}</span>
                  <span className="text-[10px] text-[#1dbf73] font-bold">{ord.licenseType}</span>
                </div>
              </div>

              {/* License & Action Bar */}
              <div className="grid md:grid-cols-12 gap-3 items-center">
                
                {/* License Key Display */}
                <div className="md:col-span-8 bg-gray-50 p-3 rounded-xl border border-gray-200 flex items-center justify-between gap-2 font-mono text-xs">
                  <div className="flex items-center gap-2 truncate">
                    <Key className="w-4 h-4 text-[#1dbf73] shrink-0" />
                    <span className="text-gray-500 text-[10px] uppercase">License Key:</span>
                    <span className="font-bold text-gray-900 truncate select-all">{ord.licenseKey}</span>
                  </div>
                  <button
                    onClick={() => copyKey(ord.licenseKey, ord.id)}
                    className="p-1.5 bg-white hover:bg-gray-100 rounded-lg text-gray-600 hover:text-gray-900 border border-gray-200 text-[10px] font-sans font-bold transition-all flex items-center gap-1 shrink-0"
                  >
                    <Copy className="w-3 h-3 text-[#1dbf73]" />
                    <span>{copiedKeyId === ord.id ? 'Copied!' : 'Copy Key'}</span>
                  </button>
                </div>

                {/* Download CTA */}
                <div className="md:col-span-4">
                  <button
                    onClick={() => onSelectOrderToDownload(ord)}
                    className="w-full bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow-xs transition-all flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Source (.ZIP)</span>
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
