
import React from 'react';

const benefits = [
  "Автоматизированный блог: публикации по расписанию без ручной рутины",
  "Отдел контент-маркетинга “под ключ” без найма сотрудников",
  "Экономию времени: до 30 часов в месяц",
  "Системный, продающий контент — под твой стиль и цели бизнеса"
];

const shortBenefits = [
    "Экономия времени до 30 часов",
    "Блог без рутины",
    "Реальные заявки из соцсетей",
    "Контент без команды"
]

const Benefits: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-100">Что получит студент</h2>
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {shortBenefits.map((benefit, index) => (
          <div key={index} className="p-6 bg-slate-800/50 border border-slate-700 rounded-xl text-lg font-semibold text-slate-200">
            {benefit}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Benefits;
