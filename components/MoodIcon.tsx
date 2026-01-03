
import React from 'react';
import { MoodType, MoodConfig } from '../types';
import { MOODS } from '../constants';

interface Props {
  type: MoodType;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  active?: boolean;
  onClick?: () => void;
}

const MoodIcon: React.FC<Props> = ({ type, size = 'md', active = false, onClick }) => {
  const mood = MOODS.find(m => m.type === type);
  if (!mood) return <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-dashed border-slate-300"></div>;

  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-10 h-10 text-xl',
    lg: 'w-14 h-14 text-2xl',
    xl: 'w-20 h-20 text-4xl'
  };

  return (
    <button
      onClick={onClick}
      disabled={!onClick}
      className={`
        ${sizeClasses[size]} 
        flex items-center justify-center rounded-full transition-all duration-200
        ${mood.color} text-white shadow-sm
        ${active ? 'ring-4 ring-offset-2 ring-slate-400 scale-110' : 'hover:scale-105'}
        ${!onClick ? 'cursor-default' : 'cursor-pointer'}
      `}
      title={mood.label}
    >
      {mood.emoji}
    </button>
  );
};

export default MoodIcon;
