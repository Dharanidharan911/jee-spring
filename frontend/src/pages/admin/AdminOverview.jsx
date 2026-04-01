import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function AdminOverview() {
  const [stats, setStats] = useState({
    exams: 0,
    sessions: 0,
    centers: 0,
    shifts: 0
  });

  useEffect(() => {
    // Parallel fetching of basic stats
    const fetchStats = async () => {
      try {
        const [exams, sessions, centers, shifts] = await Promise.all([
          api.get('/admin/setup/exams'),
          api.get('/admin/setup/sessions'),
          api.get('/admin/setup/centers'),
          api.get('/admin/setup/shifts')
        ]);
        setStats({
          exams: exams.data.length,
          sessions: sessions.data.length,
          centers: centers.data.length,
          shifts: shifts.data.length
        });
      } catch (err) {
        console.error('Failed to fetch admin stats', err);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    { title: 'Total Exams', value: stats.exams, icon: '📝', color: 'bg-navy/5 text-navy' },
    { title: 'Active Sessions', value: stats.sessions, icon: '📅', color: 'bg-saffron/5 text-saffron' },
    { title: 'Exam Centers', value: stats.centers, icon: '🏢', color: 'bg-success/5 text-success' },
    { title: 'Daily Shifts', value: stats.shifts, icon: '⏰', color: 'bg-indigo-50 text-indigo-600' },
  ];

  return (
    <div className="max-w-6xl">
      <header className="mb-12 border-b-2 border-gray-100 pb-10">
        <h1 className="font-heading text-5xl font-black text-navy mb-2 tracking-tighter uppercase underline decoration-saffron decoration-8 underline-offset-8">System Overview</h1>
        <p className="text-gray-400 font-medium text-lg">Central control for all JEE Main examination activities.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {cards.map((card, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 group hover:-translate-y-2 transition-all duration-300">
            <div className={`w-14 h-14 rounded-2xl ${card.color} flex items-center justify-center text-2xl mb-6 shadow-inner`}>
              {card.icon}
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{card.title}</p>
            <p className="text-4xl font-black text-navy font-heading tracking-tighter">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] p-12 shadow-2xl border border-gray-100 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
            <span className="text-9xl font-black font-heading text-navy">JEE</span>
         </div>
         <h2 className="font-heading text-3xl font-black text-navy mb-6 tracking-tight uppercase">Quick Setup Guide</h2>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-sm">
            <div className="space-y-4">
               <span className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center font-black">1</span>
               <h3 className="font-black text-navy uppercase tracking-widest text-[10px]">Define Foundations</h3>
               <p className="text-gray-500 leading-relaxed">Create a master Exam record (e.g., JEE 2026) to anchor all subsequent academic data.</p>
            </div>
            <div className="space-y-4">
               <span className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center font-black">2</span>
               <h3 className="font-black text-navy uppercase tracking-widest text-[10px]">Configure Sessions</h3>
               <p className="text-gray-500 leading-relaxed">Add application windows and exam dates for Phase 1 or Phase 2 cycles.</p>
            </div>
            <div className="space-y-4">
               <span className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center font-black">3</span>
               <h3 className="font-black text-navy uppercase tracking-widest text-[10px]">Assign Shifts</h3>
               <p className="text-gray-500 leading-relaxed">Break down session days into Morning/Afternoon slots to enable seat allocation.</p>
            </div>
         </div>
      </div>
    </div>
  );
}
