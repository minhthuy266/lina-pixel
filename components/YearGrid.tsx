
import React from 'react';
import { YearData, TrackType } from '../types';
import { MOODS, MONTHS, PERIOD_FLOWS } from '../constants';

interface Props {
  year: number;
  data: YearData;
  activeTrack: TrackType;
  onTrackChange: (track: TrackType) => void;
  onDayClick: (date: string) => void;
  onPrevYear: () => void;
  onNextYear: () => void;
}

const YearGrid: React.FC<Props> = ({ year, data, activeTrack, onTrackChange, onDayClick, onPrevYear, onNextYear }) => {
  const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();

  const getCellColor = (dateStr: string) => {
    const entry = data[dateStr];
    if (!entry) return 'bg-slate-50 border border-slate-100/50';

    switch (activeTrack) {
      case 'MOOD':
        const mood = MOODS.find(m => m.type === entry.mood);
        return mood ? mood.color : 'bg-slate-50';
      case 'PERIOD':
        const flow = PERIOD_FLOWS.find(f => f.type === entry.period);
        return flow ? flow.color : 'bg-slate-50';
      case 'STEPS':
        const steps = entry.steps || 0;
        if (steps === 0) return 'bg-slate-50';
        if (steps < 3000) return 'bg-orange-100';
        if (steps < 6000) return 'bg-orange-300';
        if (steps < 10000) return 'bg-orange-500';
        return 'bg-orange-700';
      case 'WATER':
        const water = entry.water || 0;
        if (water === 0) return 'bg-slate-50';
        if (water < 3) return 'bg-blue-100';
        if (water < 6) return 'bg-blue-300';
        if (water < 9) return 'bg-blue-500';
        return 'bg-blue-700';
      default:
        return 'bg-slate-50';
    }
  };

  return (
    <div className="bg-white p-2 md:p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-col h-full overflow-hidden">
      {/* Top Controls: Year Navigation & Track Switcher */}
      <div className="flex flex-col gap-3 mb-3 flex-shrink-0">
        <div className="flex items-center justify-between px-1">
          <button onClick={onPrevYear} className="w-6 h-6 flex items-center justify-center rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-400">
            <i className="fa-solid fa-chevron-left text-[10px]"></i>
          </button>
          <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em]">{year}</span>
          <button onClick={onNextYear} className="w-6 h-6 flex items-center justify-center rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-400">
            <i className="fa-solid fa-chevron-right text-[10px]"></i>
          </button>
        </div>

        {/* Track Switcher */}
        <div className="flex bg-slate-50 p-1 rounded-xl gap-1">
          {(['MOOD', 'PERIOD', 'STEPS', 'WATER'] as TrackType[]).map(t => (
            <button
              key={t}
              onClick={() => onTrackChange(t)}
              className={`flex-1 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all
                ${activeTrack === t ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}
              `}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Header: Months */}
      <div className="grid grid-cols-[25px_repeat(12,1fr)] gap-0.5 md:gap-1 mb-1 flex-shrink-0">
        <div className="text-[9px] font-bold text-slate-300 flex items-center justify-center italic">#</div>
        {MONTHS.map((month) => (
          <div key={month} className="text-[9px] md:text-[10px] text-center font-bold text-slate-400 uppercase tracking-tighter truncate">
            {month.substring(0, 3)}
          </div>
        ))}
      </div>

      {/* Grid Body */}
      <div className="flex-1 grid grid-rows-31 gap-0.5 md:gap-1 min-h-0">
        {Array.from({ length: 31 }).map((_, dIdx) => {
          const day = dIdx + 1;
          return (
            <div key={day} className="grid grid-cols-[25px_repeat(12,1fr)] gap-0.5 md:gap-1 items-stretch">
              <div className="text-[9px] md:text-[10px] flex items-center justify-end pr-1.5 font-bold text-slate-300">
                {day}
              </div>
              {MONTHS.map((_, mIdx) => {
                const isRealDay = day <= getDaysInMonth(mIdx, year);
                const dateStr = `${year}-${String(mIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                return (
                  <div
                    key={`${mIdx}-${dIdx}`}
                    onClick={() => isRealDay && onDayClick(dateStr)}
                    className={`pixel-cell rounded-[2px] cursor-pointer ${!isRealDay ? 'bg-transparent cursor-default' : getCellColor(dateStr)}`}
                    title={isRealDay ? `${day} ${MONTHS[mIdx]} ${year}` : ''}
                  />
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Dynamic Legend */}
      <div className="mt-2 pt-2 border-t border-slate-50 flex items-center justify-center gap-x-3 flex-shrink-0">
        {activeTrack === 'MOOD' && MOODS.map(m => (
          <div key={m.type} className="flex items-center gap-1">
            <div className={`w-2 h-2 rounded-full ${m.color}`}></div>
            <span className="text-[8px] font-bold text-slate-400 uppercase">{m.label}</span>
          </div>
        ))}
        {activeTrack === 'PERIOD' && PERIOD_FLOWS.map(f => (
          <div key={f.type} className="flex items-center gap-1">
            <div className={`w-2 h-2 rounded-full ${f.color}`}></div>
            <span className="text-[8px] font-bold text-slate-400 uppercase">{f.label}</span>
          </div>
        ))}
        {(activeTrack === 'STEPS' || activeTrack === 'WATER') && (
          <div className="flex items-center gap-2">
            <span className="text-[8px] font-bold text-slate-300 uppercase">Less</span>
            <div className={`w-12 h-2 rounded-full bg-gradient-to-r ${activeTrack === 'STEPS' ? 'from-orange-100 to-orange-700' : 'from-blue-100 to-blue-700'}`}></div>
            <span className="text-[8px] font-bold text-slate-300 uppercase">More</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default YearGrid;
