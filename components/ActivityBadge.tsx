
import React from 'react';
import { Activity } from '../types';

interface Props {
  activity: Activity;
  selected?: boolean;
  onClick?: () => void;
}

const ActivityBadge: React.FC<Props> = ({ activity, selected, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-200 border-2 relative group
        ${selected 
          ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' 
          : 'bg-white border-slate-100 text-slate-600 hover:border-indigo-200 hover:bg-slate-50'}
      `}
    >
      <i className={`fa-solid ${activity.icon} text-xl mb-1`}></i>
      <span className="text-[10px] font-bold uppercase tracking-tight">{activity.name}</span>
      <span className={`
        text-[7px] uppercase tracking-tighter mt-1 px-1.5 py-0.5 rounded-full font-black
        ${selected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-indigo-100'}
      `}>
        {activity.category}
      </span>
    </button>
  );
};

export default ActivityBadge;
