
import React from 'react';

const painPoints = [
  "Блог не привлекает клиентов — не знаешь, что и когда публиковать?",
  "Нет времени и сил вести соцсети самому?",
  "Устал платить подрядчикам или объяснять своё видение чужой команде?",
  "Хотел бы переключить свой блог на автопилот и заняться стратегией?",
];

const PainPoints: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-100">Главные боли</h2>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {painPoints.map((point, index) => (
          <div key={index} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
            <p className="text-lg text-slate-300">{point}</p>
          </div>
        ))}
      </div>
      <p className="mt-12 text-center text-lg md:text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-emerald-400">
        Этот курс заменит копирайтера, дизайнера и маркетолога — и сэкономит десятки часов.
      </p>
    </section>
  );
};

export default PainPoints;
