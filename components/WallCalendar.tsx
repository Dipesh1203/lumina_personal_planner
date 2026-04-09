'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

type Note = {
  id: number;
  text: string;
};

type ThemeName = 'sky' | 'rose' | 'emerald' | 'amber' | 'cyan' | 'violet' | 'blue' | 'orange' | 'slate';

type Theme = {
  accent: string;
  accentSoft: string;
  accentBorder: string;
  accentText: string;
  dayHover: string;
};

const THEME_STYLES: Record<ThemeName, Theme> = {
  sky: {
    accent: 'bg-sky-500',
    accentSoft: 'bg-sky-500/10',
    accentBorder: 'border-sky-500/20',
    accentText: 'text-sky-600',
    dayHover: 'hover:bg-sky-50',
  },
  rose: {
    accent: 'bg-rose-500',
    accentSoft: 'bg-rose-500/10',
    accentBorder: 'border-rose-500/20',
    accentText: 'text-rose-600',
    dayHover: 'hover:bg-rose-50',
  },
  emerald: {
    accent: 'bg-emerald-500',
    accentSoft: 'bg-emerald-500/10',
    accentBorder: 'border-emerald-500/20',
    accentText: 'text-emerald-600',
    dayHover: 'hover:bg-emerald-50',
  },
  amber: {
    accent: 'bg-amber-500',
    accentSoft: 'bg-amber-500/10',
    accentBorder: 'border-amber-500/20',
    accentText: 'text-amber-600',
    dayHover: 'hover:bg-amber-50',
  },
  cyan: {
    accent: 'bg-cyan-500',
    accentSoft: 'bg-cyan-500/10',
    accentBorder: 'border-cyan-500/20',
    accentText: 'text-cyan-600',
    dayHover: 'hover:bg-cyan-50',
  },
  violet: {
    accent: 'bg-violet-500',
    accentSoft: 'bg-violet-500/10',
    accentBorder: 'border-violet-500/20',
    accentText: 'text-violet-600',
    dayHover: 'hover:bg-violet-50',
  },
  blue: {
    accent: 'bg-blue-500',
    accentSoft: 'bg-blue-500/10',
    accentBorder: 'border-blue-500/20',
    accentText: 'text-blue-600',
    dayHover: 'hover:bg-blue-50',
  },
  orange: {
    accent: 'bg-orange-500',
    accentSoft: 'bg-orange-500/10',
    accentBorder: 'border-orange-500/20',
    accentText: 'text-orange-600',
    dayHover: 'hover:bg-orange-50',
  },
  slate: {
    accent: 'bg-slate-500',
    accentSoft: 'bg-slate-500/10',
    accentBorder: 'border-slate-500/20',
    accentText: 'text-slate-600',
    dayHover: 'hover:bg-slate-100',
  },
};

const MONTH_CONFIG: Record<number, { img: string; color: ThemeName }> = {
  0: { img: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?q=80&w=1000', color: 'sky' },
  1: { img: 'https://images.unsplash.com/photo-1516496636080-14fb876e029d?q=80&w=1000', color: 'rose' },
  2: { img: 'https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?q=80&w=1000', color: 'emerald' },
  3: { img: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=1000', color: 'amber' },
  4: { img: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?q=80&w=1000', color: 'cyan' },
  5: { img: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1000', color: 'violet' },
  6: { img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000', color: 'blue' },
  7: { img: 'https://images.unsplash.com/photo-1501706362039-c6e8096dce7c?q=80&w=1000', color: 'orange' },
  8: { img: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1000', color: 'emerald' },
  9: { img: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1000', color: 'sky' },
  10: { img: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?q=80&w=1000', color: 'rose' },
  11: { img: 'https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227?q=80&w=1000', color: 'slate' },
};

export default function WallCalendar({ isDark }: { isDark: boolean }) {
  const [viewDate, setViewDate] = useState(new Date(2026, 0, 1));
  const [isFlipping, setIsFlipping] = useState(false);
  const [notes, setNotes] = useState<Note[]>([]);
  const [input, setInput] = useState('');
  const flipTimeoutRef = useRef<number | null>(null);

  const monthIdx = viewDate.getMonth();
  const monthTheme = THEME_STYLES[MONTH_CONFIG[monthIdx]?.color ?? 'sky'];
  const monthImage = MONTH_CONFIG[monthIdx]?.img ?? MONTH_CONFIG[0].img;

  const handleMonthChange = (offset: number) => {
    if (flipTimeoutRef.current !== null) {
      window.clearTimeout(flipTimeoutRef.current);
    }

    setIsFlipping(true);
    flipTimeoutRef.current = window.setTimeout(() => {
      setViewDate((currentDate) => new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
      setIsFlipping(false);
      flipTimeoutRef.current = null;
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (flipTimeoutRef.current !== null) {
        window.clearTimeout(flipTimeoutRef.current);
      }
    };
  }, []);

  const addNote = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    setNotes((currentNotes) => [{ id: Date.now(), text: trimmed }, ...currentNotes]);
    setInput('');
  };

  const deleteNote = (id: number) => {
    setNotes((currentNotes) => currentNotes.filter((note) => note.id !== id));
  };

  const days = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const start = (new Date(year, month, 1).getDay() + 6) % 7;
    const count = new Date(year, month + 1, 0).getDate();
    const previousMonthCount = new Date(year, month, 0).getDate();
    const cells: Array<{ d: number; current: boolean }> = [];

    for (let index = start - 1; index >= 0; index -= 1) {
      cells.push({ d: previousMonthCount - index, current: false });
    }

    for (let day = 1; day <= count; day += 1) {
      cells.push({ d: day, current: true });
    }

    while (cells.length < 42) {
      cells.push({ d: cells.length - count - start + 1, current: false });
    }

    return cells;
  }, [viewDate]);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-10">
      <div className="grid lg:grid-cols-12 gap-8 lg:items-stretch">
        <div className="lg:col-span-4 order-2 lg:order-1">
          <div className={`h-full p-8 rounded-4xl border transition-all duration-500 ${isDark ? 'bg-slate-950/60 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900 shadow-xl shadow-slate-200/50'}`}>
            <h2 className="text-sm font-black tracking-[0.3em] mb-8 flex items-center gap-3">
              <span className={`w-3 h-3 rounded-full ${monthTheme.accent} shadow-lg shadow-slate-300/40 pulse`} />
              PLANNER
            </h2>

            <div className="relative mb-10">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    addNote();
                  }
                }}
                placeholder="Write a goal..."
                className={`w-full bg-transparent border-b-2 py-2 outline-none transition-all ${isDark ? 'border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-sky-400' : 'border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-600'}`}
              />
              <button
                type="button"
                onClick={addNote}
                className={`mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${isDark ? 'bg-slate-800 text-slate-100 hover:bg-slate-700' : 'bg-slate-900 text-white hover:bg-slate-700'}`}
              >
                Add note
              </button>
            </div>

            <div className="space-y-6 max-h-112 overflow-y-auto pr-2 custom-scrollbar">
              {notes.length === 0 ? (
                <div className="opacity-30 flex flex-col gap-4" aria-live="polite">
                  {[...Array(5)].map((_, index) => (
                    <div key={index} className={`h-4 w-full rounded-full ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`} />
                  ))}
                </div>
              ) : (
                notes.map((note) => (
                  <div key={note.id} className="group flex items-start justify-between gap-4 animate-in slide-in-from-left duration-300">
                    <div className="flex items-start gap-4 min-w-0">
                      <div className={`mt-1.5 w-2 h-2 rounded-full ${monthTheme.accent}`} />
                      <p className={`text-sm font-medium leading-relaxed wrap-break-word ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{note.text}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteNote(note.id)}
                      className={`rounded-lg px-2 py-1 text-xs font-semibold transition-colors ${isDark ? 'text-slate-400 hover:bg-slate-800 hover:text-slate-100' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-900'}`}
                      aria-label="Delete note"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 order-1 lg:order-2">
          <div className={`relative transition-all duration-500 transform ${isFlipping ? 'scale-95 opacity-50 rotate-x-12' : 'scale-100 opacity-100'}`}>
            <div className={`rounded-[2.5rem] overflow-hidden border shadow-2xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
              <div className="relative h-64 overflow-hidden">
                <img
                  src={monthImage}
                  className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-110"
                  alt="Season"
                />
                <div className={`absolute inset-0 bg-linear-to-t ${isDark ? 'from-slate-950 via-slate-950/40 to-transparent' : 'from-white via-white/20 to-transparent'}`} />

                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleMonthChange(-1)}
                        className="w-12 h-12 rounded-full backdrop-blur-md bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all"
                        aria-label="Previous month"
                        type="button"
                      >
                        ←
                      </button>
                      <button
                        onClick={() => handleMonthChange(1)}
                        className="w-12 h-12 rounded-full backdrop-blur-md bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all"
                        aria-label="Next month"
                        type="button"
                      >
                        →
                      </button>
                    </div>
                    <div className="text-right text-white">
                      <p className="text-xs font-black tracking-widest opacity-70">{viewDate.getFullYear()}</p>
                      <h3 className="text-4xl font-black italic">{viewDate.toLocaleString('default', { month: 'long' }).toUpperCase()}</h3>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 pt-2">
                <div className="grid grid-cols-7 mb-6">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                    <span key={day + index} className={`text-center text-[10px] font-black tracking-widest ${index > 4 ? monthTheme.accentText : isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                      {day}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {days.map((day, index) => (
                    <div
                      key={`${day.d}-${index}`}
                      className={`group relative aspect-square flex items-center justify-center rounded-2xl text-sm font-bold transition-all duration-300 ${day.current ? 'cursor-pointer' : 'opacity-10 cursor-default'} ${day.current ? (isDark ? 'text-slate-200 hover:bg-slate-800' : `text-slate-800 ${monthTheme.dayHover}`) : ''}`}
                    >
                      <span className="z-10">{day.d}</span>
                      {day.current && (
                        <div className={`pointer-events-none absolute inset-0 rounded-2xl scale-0 group-hover:scale-100 transition-transform ${monthTheme.accentSoft} border-2 ${monthTheme.accentBorder}`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .rotate-x-12 {
          transform: perspective(1000px) rotateX(10deg);
        }

        .pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }

          50% {
            opacity: 0.7;
            transform: scale(1.2);
          }
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(100, 100, 100, 0.2);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}