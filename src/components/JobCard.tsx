import React from 'react';
import { Briefcase, MapPin, DollarSign, Calendar, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  postedAt: string;
  url: string;
  source: string;
  verified: boolean;
  description: string;
  skills: string[];
}

export function JobCard({ job }: { job: Job }) {
  const timeAgo = (date: string) => {
    const now = new Date();
    const then = new Date(date);
    const diff = now.getTime() - then.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'Agora mesmo';
    if (hours < 24) return `há ${hours}h`;
    return `há ${Math.floor(hours / 24)}d`;
  };

  return (
    <div className="glass p-6 rounded-2xl group relative overflow-hidden transition-all duration-300">
      {/* Background Glow */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-primary rounded-full blur-[60px] opacity-10 group-hover:opacity-20 transition-opacity" />
      
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
            {job.title}
          </h3>
          <p className="text-slate-400 font-medium flex items-center gap-2">
            {job.company}
            {job.verified && (
              <span className="badge-verified">
                <CheckCircle2 size={12} />
                Verificado pela FILÓ
              </span>
            )}
          </p>
        </div>
        <a 
          href={job.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="p-2 bg-white/5 rounded-lg text-slate-400 hover:text-white hover:bg-primary transition-all"
        >
          <ArrowUpRight size={20} />
        </a>
      </div>

      <div className="grid grid-cols-2 gap-y-3 mb-5">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={16} />
          {job.location}
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Briefcase size={16} />
          {job.type}
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <DollarSign size={16} />
          {job.salary}
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Calendar size={16} />
          {timeAgo(job.postedAt)}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
        {job.skills.map(skill => (
          <span key={skill} className="px-3 py-1 bg-white/5 rounded-full text-xs text-slate-400 border border-white/5">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
