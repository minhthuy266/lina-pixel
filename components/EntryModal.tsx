
import React, { useState, useMemo } from 'react';
import { DayEntry, MoodType, Activity, PeriodFlow } from '../types';
import { MOODS, ACTIVITIES, PERIOD_FLOWS } from '../constants';
import MoodIcon from './MoodIcon';
import ActivityBadge from './ActivityBadge';

interface Props {
  date: string;
  existingEntry?: DayEntry;
  onSave: (entry: DayEntry) => void;
  onClose: () => void;
}

const EntryModal: React.FC<Props> = ({ date, existingEntry, onSave, onClose }) => {
  // Mặc định: 7000 bước và 8 ly nước nếu là entry mới hoàn toàn
  const [mood, setMood] = useState<MoodType>(existingEntry?.mood || 'MEH');
  const [selectedActivities, setSelectedActivities] = useState<string[]>(existingEntry?.activities || []);
  const [note, setNote] = useState(existingEntry?.note || '');
  const [period, setPeriod] = useState<PeriodFlow>(existingEntry?.period || 'NONE');
  const [steps, setSteps] = useState<number>(existingEntry?.steps !== undefined ? existingEntry.steps : 7000);
  const [water, setWater] = useState<number>(existingEntry?.water !== undefined ? existingEntry.water : 8);

  const groupedActivities = useMemo(() => {
    const groups: Record<string, Activity[]> = {};
    ACTIVITIES.forEach(activity => {
      if (!groups[activity.category]) groups[activity.category] = [];
      groups[activity.category].push(activity);
    });
    return groups;
  }, []);

  const handleSave = () => {
    onSave({ date, mood, activities: selectedActivities, note, period, steps, water });
  };

  const formattedDate = new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
      <div className="bg-white rounded-[32px] w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-fadeIn">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h2 className="text-xl font-black text-slate-800 tracking-tight">Daily Check-in</h2>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{formattedDate}</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all border border-slate-100">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-8 scrollbar-hide">
          {/* Mood */}
          <section>
            <div className="flex items-center justify-between mb-4">
               <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                 <i className="fa-solid fa-face-smile text-indigo-400"></i> How do you feel?
               </h3>
               <span className="text-[10px] font-black bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full uppercase">Required</span>
            </div>
            <div className="flex justify-between items-center px-2">
              {MOODS.map(m => (
                <div key={m.type} className="flex flex-col items-center gap-2">
                  <MoodIcon type={m.type} size="lg" active={mood === m.type} onClick={() => setMood(m.type)} />
                  <span className={`text-[10px] font-black uppercase tracking-tighter ${mood === m.type ? 'text-indigo-600' : 'text-slate-300'}`}>{m.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Health Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="bg-blue-50/50 p-4 rounded-[24px] border border-blue-100/50">
              <h3 className="text-[10px] font-black text-blue-400 uppercase mb-3 tracking-widest flex items-center gap-2">
                <i className="fa-solid fa-faucet-water"></i> Hydration
              </h3>
              <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-sm border border-blue-100">
                <button onClick={() => setWater(Math.max(0, water - 1))} className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 font-black hover:bg-blue-100 transition-colors">-</button>
                <div className="flex-1 text-center">
                  <span className="text-xl font-black text-blue-600">{water}</span>
                  <span className="text-[8px] font-black text-blue-400 uppercase ml-1">Glasses</span>
                </div>
                <button onClick={() => setWater(water + 1)} className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 font-black hover:bg-blue-100 transition-colors">+</button>
              </div>
            </section>

            <section className="bg-orange-50/50 p-4 rounded-[24px] border border-orange-100/50">
              <h3 className="text-[10px] font-black text-orange-400 uppercase mb-3 tracking-widest flex items-center gap-2">
                <i className="fa-solid fa-shoe-prints"></i> Movement
              </h3>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-orange-100">
                <div className="flex justify-between items-end mb-1">
                  <span className="text-xl font-black text-orange-600">{steps.toLocaleString()}</span>
                  <span className="text-[8px] font-black text-orange-400 uppercase mb-1">Steps</span>
                </div>
                <input 
                  type="range" min="0" max="25000" step="500" value={steps} 
                  onChange={(e) => setSteps(parseInt(e.target.value))}
                  className="w-full accent-orange-500 h-1.5 bg-orange-50 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </section>
          </div>

          <section className="bg-rose-50/50 p-4 rounded-[24px] border border-rose-100/50">
            <h3 className="text-[10px] font-black text-rose-400 uppercase mb-3 tracking-widest flex items-center gap-2">
              <i className="fa-solid fa-calendar-heart"></i> Cycle Tracking
            </h3>
            <div className="flex gap-2">
              <button 
                onClick={() => setPeriod(period === 'NONE' ? 'MEDIUM' : 'NONE')}
                className={`flex-1 py-3 rounded-2xl border-2 transition-all font-black text-[10px] uppercase tracking-widest ${period !== 'NONE' ? 'bg-white border-rose-500 text-rose-600 shadow-sm' : 'bg-white border-slate-100 text-slate-300'}`}
              >
                {period === 'NONE' ? 'Not Active' : 'Active Flow'}
              </button>
              {period !== 'NONE' && (
                <div className="flex gap-2 bg-white p-1.5 rounded-2xl border border-rose-100 shadow-sm">
                  {PERIOD_FLOWS.map(f => (
                    <button 
                      key={f.type} 
                      onClick={() => setPeriod(f.type)} 
                      className={`w-8 h-8 rounded-xl ${f.color} transition-all ${period === f.type ? 'ring-2 ring-offset-2 ring-rose-500 scale-110' : 'opacity-20 hover:opacity-50'}`}
                      title={f.label}
                    ></button>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Activities */}
          <section className="space-y-6">
            <h3 className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest flex items-center gap-2">
              <i className="fa-solid fa-shapes text-indigo-400"></i> Activities
            </h3>
            {Object.entries(groupedActivities).map(([category, items]) => (
              <div key={category} className="space-y-3">
                <h4 className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em] pl-1 border-l-2 border-slate-100 ml-1">{category}</h4>
                <div className="grid grid-cols-4 gap-2">
                  {items.map(activity => (
                    <ActivityBadge 
                      key={activity.id} activity={activity} 
                      selected={selectedActivities.includes(activity.id)}
                      onClick={() => setSelectedActivities(prev => prev.includes(activity.id) ? prev.filter(a => a !== activity.id) : [...prev, activity.id])}
                    />
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* Notes */}
          <section>
            <h3 className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest flex items-center gap-2">
              <i className="fa-solid fa-pen-fancy text-indigo-400"></i> Reflections
            </h3>
            <textarea
              className="w-full p-5 rounded-3xl bg-slate-50 border border-slate-100 focus:border-indigo-500 focus:bg-white transition-all resize-none text-slate-700 h-32 text-sm shadow-inner"
              placeholder="What made today special?..." value={note} onChange={(e) => setNote(e.target.value)}
            />
          </section>
        </div>

        <div className="p-6 bg-white border-t border-slate-100 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
          <button 
            onClick={handleSave} 
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-100 transition-all active:scale-[0.98] uppercase tracking-widest text-xs"
          >
            Confirm Pixel
          </button>
        </div>
      </div>
    </div>
  );
};

export default EntryModal;
