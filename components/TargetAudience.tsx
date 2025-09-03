
import React from 'react';

const audiences = [
  { name: 'Эксперты и предприниматели', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.07a2.25 2.25 0 01-2.25 2.25h-11.5a2.25 2.25 0 01-2.25-2.25v-4.07a2.25 2.25 0 01.92-1.73l5.75-4.31a2.25 2.25 0 012.66 0l5.75 4.31a2.25 2.25 0 01.92 1.73z" /> },
  { name: 'Блогеры', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /> },
  { name: 'Консультанты/коучи', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6-2.292m0 0v14.25" /> },
  { name: 'Все, кто хочет результат', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /> },
];

const TargetAudience: React.FC = () => {
  return (
    <section className="max-w-5xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-100">Кому это подходит</h2>
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        {audiences.map((audience) => (
          <div key={audience.name} className="flex flex-col items-center text-center p-6 bg-slate-800/50 border border-slate-700 rounded-2xl transition-all duration-300 hover:border-violet-500 hover:bg-slate-800">
            <div className="mb-4 text-violet-400">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
                {audience.icon}
              </svg>
            </div>
            <p className="font-semibold text-slate-200">{audience.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TargetAudience;
