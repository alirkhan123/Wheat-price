/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Wheat, 
  ArrowRightLeft, 
  TrendingDown, 
  TrendingUp, 
  DollarSign, 
  Coins,
  Scale,
  RefreshCcw,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // State for Local Price (Pakistan context)
  const [localUnit, setLocalUnit] = useState('Mound');
  const [localWeight, setLocalWeight] = useState(40);
  const [localRate, setLocalRate] = useState(3500);

  // State for International Price (USD context)
  const [intUnit, setIntUnit] = useState('Bushel');
  const [intWeight, setIntWeight] = useState(27.22);
  const [intRate, setIntRate] = useState(6.1);

  // Settings
  const [exchangeRate, setExchangeRate] = useState(278.5);

  // Calculations
  const stats = useMemo(() => {
    const localPricePerKg = localRate / localWeight;
    const intPriceUsdPerKg = intRate / intWeight;
    const intPricePkrPerKg = intPriceUsdPerKg * exchangeRate;

    const diffPkr = localPricePerKg - intPricePkrPerKg;
    const diffPercent = (diffPkr / intPricePkrPerKg) * 100;

    return {
      localPricePerKg,
      intPricePkrPerKg,
      intPriceUsdPerKg,
      diffPkr,
      diffPercent,
      isLocalCheaper: localPricePerKg < intPricePkrPerKg
    };
  }, [localRate, localWeight, intRate, intWeight, exchangeRate]);

  const handleReset = () => {
    setLocalUnit('Mound');
    setLocalWeight(40);
    setLocalRate(3500);
    setIntUnit('Bushel');
    setIntWeight(27.22);
    setIntRate(6.1);
    setExchangeRate(278.5);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-amber-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-600 text-white rounded-xl shadow-lg shadow-amber-200">
              <Wheat size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">Wheat Price Comparator</h1>
              <p className="text-sm text-slate-500 font-medium italic">Local vs International Market Analysis</p>
            </div>
          </div>
          <button 
            onClick={handleReset}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
          >
            <RefreshCcw size={16} />
            Reset Defaults
          </button>
        </header>

        {/* Global Settings */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-4 text-amber-700">
            <ArrowRightLeft size={18} />
            <h2 className="text-sm font-bold uppercase tracking-wider">Exchange Rate Setup</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">1 USD to PKR</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <Coins size={16} />
                </div>
                <input 
                  type="number" 
                  min="0"
                  step="0.01"
                  value={exchangeRate} 
                  onChange={(e) => setExchangeRate(Math.max(0, Number(e.target.value)))}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all font-mono font-bold"
                />
              </div>
            </div>
            <div className="hidden lg:block pb-1">
              <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
                Calculations are normalized to Price per Kilogram for accurate comparison across different units.
              </p>
            </div>
          </div>
        </section>

        {/* Calculator Grid */}
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Local Price Panel */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                  <Coins size={20} />
                </div>
                <h3 className="font-bold text-slate-800">Local Market</h3>
              </div>
              
              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Unit Name</label>
                  <input 
                    type="text" 
                    value={localUnit} 
                    onChange={(e) => setLocalUnit(e.target.value)}
                    placeholder="e.g., Mound"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Weight (kg)</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        min="0.1"
                        step="0.1"
                        value={localWeight} 
                        onChange={(e) => setLocalWeight(Math.max(0.1, Number(e.target.value)))}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none font-mono"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Rate (PKR)</label>
                    <input 
                      type="number" 
                      min="0"
                      step="1"
                      value={localRate} 
                      onChange={(e) => setLocalRate(Math.max(0, Number(e.target.value)))}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none font-mono font-bold"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">Normalized Price</span>
                  <span className="text-2xl font-mono font-bold text-emerald-600">
                    {stats.localPricePerKg.toFixed(2)}
                  </span>
                </div>
                <div className="text-right text-[10px] font-bold text-slate-400 uppercase tracking-tighter">PKR per Kilogram</div>
              </div>
            </div>
          </div>

          {/* International Price Panel */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <DollarSign size={20} />
                </div>
                <h3 className="font-bold text-slate-800">International Market</h3>
              </div>
              
              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Unit Name</label>
                  <input 
                    type="text" 
                    value={intUnit} 
                    onChange={(e) => setIntUnit(e.target.value)}
                    placeholder="e.g., Bushel"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Weight (kg)</label>
                    <input 
                      type="number" 
                      min="0.1"
                      step="0.01"
                      value={intWeight} 
                      onChange={(e) => setIntWeight(Math.max(0.1, Number(e.target.value)))}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Rate (USD)</label>
                    <input 
                      type="number" 
                      min="0"
                      step="0.01"
                      value={intRate} 
                      onChange={(e) => setIntRate(Math.max(0, Number(e.target.value)))}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono font-bold"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">Normalized Price</span>
                  <div className="text-right">
                    <div className="text-2xl font-mono font-bold text-blue-600">
                      {stats.intPricePkrPerKg.toFixed(2)}
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-1 items-center text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                  <span>PKR / KG</span>
                  <span className="mx-1 opacity-20">|</span>
                  <span className="text-blue-400">${stats.intPriceUsdPerKg.toFixed(4)} USD / KG</span>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Result Panel */}
          <div className="lg:col-span-1 flex flex-col">
            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-2xl flex-grow flex flex-col justify-between relative overflow-hidden group">
              {/* Decorative background element */}
              <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-all duration-700" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-8 opacity-60">
                  <Scale size={20} />
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Comparison Summary</h3>
                </div>

                <div className="space-y-8">
                  <div>
                    <div className="text-sm font-medium opacity-50 mb-2">Price Difference (per KG)</div>
                    <div className={`text-4xl font-mono font-black mb-2 flex items-center gap-3 ${stats.diffPkr > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {stats.diffPkr > 0 ? <TrendingUp size={32} /> : <TrendingDown size={32} />}
                      {Math.abs(stats.diffPkr).toFixed(2)} <span className="text-xl">PKR</span>
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
                    <div className="text-[10px] font-bold opacity-40 uppercase tracking-widest mb-3">Analysis</div>
                    <p className="text-sm leading-relaxed mb-4">
                      {stats.isLocalCheaper ? (
                        <>Local wheat is <span className="text-emerald-400 font-bold">{Math.abs(stats.diffPercent).toFixed(1)}% cheaper</span> than the international market.</>
                      ) : (
                        <>Local wheat is <span className="text-amber-400 font-bold">{Math.abs(stats.diffPercent).toFixed(1)}% more expensive</span> than the international market.</>
                      )}
                    </p>
                    <div className="flex items-center gap-2 text-xs opacity-50 italic">
                      <Info size={14} />
                      Excluding taxes & freight
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-8 relative z-10">
                <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                  <div>
                    <div className="text-[10px] font-bold opacity-30 uppercase tracking-widest mb-1">Local/{localUnit}</div>
                    <div className="font-mono text-lg font-bold">{localRate.toLocaleString()} <span className="text-[10px] opacity-50">PKR</span></div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold opacity-30 uppercase tracking-widest mb-1">{intUnit} Rate (PKR)</div>
                    <div className="font-mono text-lg font-bold">{(stats.intPricePkrPerKg * intWeight).toLocaleString(undefined, {maximumFractionDigits: 0})} <span className="text-[10px] opacity-50">PKR</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </main>

        {/* Footer info */}
        <footer className="text-center pb-12">
          <p className="text-xs text-slate-400 font-medium tracking-wide max-w-lg mx-auto leading-loose">
            Standard Weight References: 1 Mound ≈ 40kg (South Asia) | 1 Bushel ≈ 27.2155kg (US Wheat Standard). 
            Values provided are for estimation purposes and do not include shipping, duties, or local transport costs.
          </p>
        </footer>
      </div>
    </div>
  );
}
