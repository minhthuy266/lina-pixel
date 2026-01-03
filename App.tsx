
import React, { useState, useEffect, useCallback } from 'react';
import { YearData, DayEntry, AIInsight, TrackType } from './types';
import { MONTHS } from './constants';
import YearGrid from './components/YearGrid';
import EntryModal from './components/EntryModal';
import StatsView from './components/StatsView';
import MoodIcon from './components/MoodIcon';
import { getMoodInsights } from './services/geminiService';

const App: React.FC = () => {
  const [data, setData] = useState<YearData>(() => {
    const saved = localStorage.getItem('pixellife_data');
    return saved ? JSON.parse(saved) : {};
  });
  const [activeTab, setActiveTab] = useState<'calendar' | 'stats'>('calendar');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [insights, setInsights] = useState<AIInsight | null>(null);
  const [isInsightLoading, setIsInsightLoading] = useState(false);
  const [viewYear, setViewYear] = useState(new Date().getFullYear());
  const [activeTrack, setActiveTrack] = useState<TrackType>('MOOD');

  useEffect(() => {
    localStorage.setItem('pixellife_data', JSON.stringify(data));
  }, [data]);

  const handleSaveEntry = (entry: DayEntry) => {
    setData(prev => ({ ...prev, [entry.date]: entry }));
    setSelectedDate(null);
  };

  const fetchInsights = useCallback(async () => {
    setIsInsightLoading(true);
    const sortedEntries = Object.values(data).sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    const result = await getMoodInsights(sortedEntries);
    setInsights(result);
    setIsInsightLoading(false);
  }, [data]);

  const today = new Date().toISOString().split('T')[0];
  const todayEntry = data[today];

  return (
    <div className="h-screen flex flex-col md:flex-row bg-slate-50 overflow-hidden">
      {/* Sidebar Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 h-14 bg-white border-t border-slate-200 z-40 md:relative md:w-16 md:h-full md:border-r md:border-t-0 flex md:flex-col items-center justify-around md:justify-center md:gap-8 px-4 md:px-0 flex-shrink-0">
        <div className="hidden md:flex flex-col items-center mb-10">
          <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
            <i className="fa-solid fa-cube text-lg"></i>
          </div>
        </div>
        
        <button onClick={() => setActiveTab('calendar')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'calendar' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}>
          <i className="fa-solid fa-calendar-days text-lg"></i>
          <span className="text-[9px] font-bold uppercase tracking-widest">Grid</span>
        </button>

        <button onClick={() => setActiveTab('stats')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'stats' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}>
          <i className="fa-solid fa-chart-line text-lg"></i>
          <span className="text-[9px] font-bold uppercase tracking-widest">Stats</span>
        </button>

        <button onClick={() => setSelectedDate(today)} className="flex md:hidden flex-col items-center justify-center -mt-6 w-12 h-12 bg-indigo-600 rounded-full text-white shadow-xl ring-4 ring-slate-50">
          <i className="fa-solid fa-plus text-lg"></i>
        </button>

        <div className="hidden md:block flex-grow"></div>
        <button className="text-slate-400 hover:text-slate-600 hidden md:block mb-4"><i className="fa-solid fa-gear text-lg"></i></button>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col p-2 md:p-4 overflow-hidden min-h-0">
        <header className="flex items-center justify-between mb-2 flex-shrink-0 px-2">
          <div><h1 className="text-xl font-black text-slate-800 tracking-tight leading-none">PixelLife <span className="text-indigo-600">{viewYear}</span></h1></div>
          <div className="flex items-center gap-2">
            <button onClick={() => setSelectedDate(today)} className="hidden sm:flex bg-white border border-slate-200 text-slate-700 text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-sm hover:shadow-md transition-all items-center gap-1.5">
              <i className="fa-solid fa-pen-nib text-indigo-500"></i> Check-in
            </button>
            {todayEntry && <MoodIcon type={todayEntry.mood} size="sm" />}
          </div>
        </header>

        <div className="flex-1 flex flex-col overflow-hidden min-h-0">
          {activeTab === 'calendar' ? (
            <div className="flex-1 flex flex-col gap-2 min-h-0 overflow-hidden">
              <div className="flex-1 min-h-0">
                <YearGrid 
                  year={viewYear} data={data} 
                  activeTrack={activeTrack} onTrackChange={setActiveTrack}
                  onDayClick={(date) => setSelectedDate(date)}
                  onPrevYear={() => setViewYear(v => v - 1)}
                  onNextYear={() => setViewYear(v => v + 1)}
                />
              </div>

              {/* Insights Bar */}
              <div className="flex-shrink-0">
                {!insights && !isInsightLoading ? (
                  <button onClick={fetchInsights} className="w-full bg-indigo-50 text-indigo-700 text-[10px] font-bold py-2 px-4 rounded-xl border border-indigo-100 flex items-center justify-center gap-2 hover:bg-indigo-100">
                    <i className="fa-solid fa-wand-magic-sparkles text-indigo-500"></i> Analyze with AI
                  </button>
                ) : insights ? (
                  <div className="bg-slate-800 text-white rounded-xl p-2 px-3 border border-slate-700 flex items-center justify-between gap-4 animate-fadeIn">
                    <div className="flex items-center gap-2 min-w-0">
                      <i className="fa-solid fa-sparkles text-indigo-400 text-[10px] flex-shrink-0"></i>
                      <p className="text-[10px] truncate italic text-slate-300">"{insights.summary}"</p>
                    </div>
                    <span className="text-[9px] font-bold bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded uppercase tracking-wider">{insights.trend}</span>
                  </div>
                ) : (
                  <div className="flex justify-center py-1"><i className="fa-solid fa-circle-notch fa-spin text-indigo-600 text-xs"></i></div>
                )}
              </div>
            </div>
          ) : (
            <div className="h-full overflow-y-auto pr-2 pb-20 md:pb-4"><StatsView data={data} /></div>
          )}
        </div>
      </main>

      {selectedDate && <EntryModal date={selectedDate} existingEntry={data[selectedDate]} onSave={handleSaveEntry} onClose={() => setSelectedDate(null)} />}
    </div>
  );
};

export default App;
