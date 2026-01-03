
import React from 'react';
import { YearData, MoodType } from '../types';
import { MOODS } from '../constants';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

interface Props {
  data: YearData;
}

const StatsView: React.FC<Props> = ({ data }) => {
  const entries = Object.values(data);
  
  // Calculate distribution
  const moodCounts = MOODS.map(m => ({
    name: m.label,
    value: entries.filter(e => e.mood === m.type).length,
    color: m.color.replace('bg-', '')
  })).filter(item => item.value > 0);

  // Simple mood flow (last 14 days)
  const last14Days = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    const dateStr = d.toISOString().split('T')[0];
    const entry = data[dateStr];
    return {
      name: d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
      score: entry ? MOODS.find(m => m.type === entry.mood)?.score || 0 : null
    };
  });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mood Distribution */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Mood Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={moodCounts}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {moodCounts.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={`var(--tw-color-${entry.color})`} style={{ fill: entry.name === 'Rad' ? '#10b981' : entry.name === 'Good' ? '#4ade80' : entry.name === 'Meh' ? '#facc15' : entry.name === 'Bad' ? '#fb923c' : '#ef4444' }} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {moodCounts.map(m => (
              <div key={m.name} className="flex items-center justify-between text-xs px-2 py-1 rounded-lg bg-slate-50">
                <span className="font-semibold text-slate-600">{m.name}</span>
                <span className="font-bold text-slate-800">{m.value} days</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mood Flow */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Recent Mood Flow</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={last14Days}>
                <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 5]} hide />
                <Tooltip />
                <Bar dataKey="score" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-[10px] text-slate-400 mt-4 uppercase font-bold tracking-widest">Last 14 Days</p>
        </div>
      </div>
    </div>
  );
};

export default StatsView;
