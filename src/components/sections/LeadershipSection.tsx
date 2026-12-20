import React from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { leadershipData } from '../../data/leadership';
import { FaBriefcase, FaUsers } from 'react-icons/fa';

export const LeadershipSection: React.FC = () => {
  return (
    <section id="leadership" className="py-20 sm:py-24 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Leadership"
          subtitle="Campus leadership roles, student coordination, and representation."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {leadershipData.map((item, idx) => (
            <GlassCard key={item.id} delay={idx * 0.1} className="p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    {item.icon === 'briefcase' ? (
                      <FaBriefcase className="w-7 h-7 text-sky-500" />
                    ) : (
                      <FaUsers className="w-7 h-7 text-purple-500" />
                    )}
                  </div>

                  <span className="px-3.5 py-1.5 text-xs font-extrabold rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
                  {item.role}
                </h3>
                <span className="block text-sm font-bold text-sky-600 dark:text-sky-400 mb-4">
                  {item.organization}
                </span>

                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                  {item.description}
                </p>

                <div className="space-y-2">
                  <span className="text-xs uppercase font-extrabold text-slate-700 dark:text-slate-300 block">
                    Key Responsibilities:
                  </span>
                  <ul className="space-y-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {item.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};
