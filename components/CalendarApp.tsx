'use client';

import React, { useState } from 'react';
import WallCalendar from './WallCalendar';

export default function CalendarApp() {
  const [isDark, setIsDark] = useState(false);

  const handleExport = () => {
    window.print();
  };

  return (
    <div className={`${isDark ? 'dark' : ''} selection:bg-sky-500/30`}>
      <div className={`min-h-screen transition-colors duration-700 font-sans ${isDark ? 'bg-[#0B0F1A] text-slate-100' : 'bg-[#F8FAFC] text-slate-900'
        }`}>

        {/* Modern Navbar */}
        <header
          className={`sticky top-0 border-b backdrop-blur-xl transition-all ${isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-200'
            }`}
          style={{ zIndex: 100 }}
        >
          <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/20"
                style={{ backgroundImage: 'linear-gradient(135deg, #0ea5e9 0%, #4f46e5 100%)' }}
              >
                <span className="text-white text-xl">📅</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-black tracking-tight leading-none">LUMINA</h1>
                <p className={`text-[10px] font-bold tracking-[0.2em] uppercase ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                  Personal Planner
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsDark(!isDark)}
                className={`p-2.5 rounded-xl transition-all duration-300 hover:scale-110 active:scale-90 border ${isDark ? 'bg-slate-800 border-slate-700 text-yellow-400' : 'bg-white border-slate-200 text-slate-600 shadow-sm'
                  }`}
              >
                {isDark ? '☀️' : '🌙'}
              </button>
              <button
                onClick={handleExport}
                className="hidden md:block px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold transition-all shadow-lg shadow-sky-600/20"
              >
                Export PDF
              </button>
            </div>
          </div>
        </header>

        <main className="relative">
          <WallCalendar isDark={isDark} />
        </main>
      </div>
    </div>
  );
}