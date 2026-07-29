import React, { useState } from 'react';
import { Product, AICodeAnalysis } from '../types';
import { Sparkles, ShieldCheck, Cpu, CheckCircle2, AlertTriangle, Clock, RefreshCw, Layers } from 'lucide-react';

interface AICodeInspectorProps {
  product: Product;
}

export const AICodeInspector: React.FC<AICodeInspectorProps> = ({ product }) => {
  const [analysis, setAnalysis] = useState<AICodeAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRunInspector = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/products/${product.id}/ai-analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await res.json();
      if (res.ok && data.analysis) {
        setAnalysis(data.analysis);
      } else {
        setError(data.error || 'Failed to generate code inspection report.');
      }
    } catch (err: any) {
      setError('Network error running Gemini Code Audit.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-4 shadow-xs">
      {/* Header Banner */}
      <div className="flex items-center justify-between flex-wrap gap-3 pb-3 border-b border-gray-200">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#1dbf73] border border-emerald-200 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#1dbf73]" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-gray-900 flex items-center gap-2">
              Gemini AI Technical Inspector
              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-emerald-50 text-[#1dbf73] border border-emerald-200">
                gemini-3.6-flash
              </span>
            </h4>
            <p className="text-xs text-gray-500">Automated AI architecture evaluation, security rating & setup complexity breakdown</p>
          </div>
        </div>

        {!analysis && (
          <button
            onClick={handleRunInspector}
            disabled={loading}
            className="bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold text-xs px-3.5 py-2 rounded-lg transition-all shadow-xs flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Scanning Codebase...</span>
              </>
            ) : (
              <>
                <Cpu className="w-3.5 h-3.5 text-white" />
                <span>Run AI Code Audit</span>
              </>
            )}
          </button>
        )}
      </div>

      {error && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs flex items-center gap-2 font-medium">
          <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Analysis Output View */}
      {analysis && (
        <div className="space-y-4 pt-1 animate-fadeIn">
          {/* Top Score Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
              <p className="text-[11px] text-gray-500 uppercase font-mono">Tech Stack Score</p>
              <p className="text-xl font-extrabold text-[#1dbf73] mt-0.5">{analysis.techStackScore}/100</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
              <p className="text-[11px] text-gray-500 uppercase font-mono">Code Quality</p>
              <p className="text-xl font-extrabold text-[#1dbf73] mt-0.5">{analysis.codeQualityScore}/100</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
              <p className="text-[11px] text-gray-500 uppercase font-mono">Security Rating</p>
              <p className="text-xl font-extrabold text-emerald-600 mt-0.5">{analysis.securityRating}</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
              <p className="text-[11px] text-gray-500 uppercase font-mono">Setup Effort</p>
              <p className="text-xl font-extrabold text-gray-800 mt-0.5 flex items-center justify-center gap-1">
                <Clock className="w-4 h-4 text-gray-400" />
                ~{analysis.setupEffortMinutes}m
              </p>
            </div>
          </div>

          {/* Summary Box */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3.5 text-xs text-gray-700 leading-relaxed">
            <span className="font-bold text-gray-900 block mb-1">Architecture Overview ({analysis.architectureType}):</span>
            {analysis.summary}
          </div>

          {/* Pros & Considerations Grid */}
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-emerald-50/50 border border-emerald-200 rounded-lg p-3 space-y-1.5">
              <span className="font-bold text-[#1dbf73] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Technical Strengths
              </span>
              <ul className="space-y-1 text-gray-700 list-disc list-inside">
                {analysis.pros.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-50/50 border border-amber-200 rounded-lg p-3 space-y-1.5">
              <span className="font-bold text-amber-700 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" /> Deployment Notes
              </span>
              <ul className="space-y-1 text-gray-700 list-disc list-inside">
                {analysis.potentialConsiderations.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              onClick={handleRunInspector}
              className="text-[11px] text-[#1dbf73] font-bold hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Re-run AI Audit
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
