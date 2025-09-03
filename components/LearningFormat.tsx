
import React from 'react';

const formats = [
  { title: "Чат поддержки и разборы работ", icon: <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /> },
  { title: "Домашние задания: учишься на своих темах и проектах", icon: <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" /> },
  { title: "Вечный доступ ко всем материалам", icon: <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /> },
  { title: "Проходишь в своём темпе или по расписанию", icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /> },
];

const LearningFormat: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-100">Как проходит обучение</h2>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {formats.map((format) => (
          <div key={format.title} className="flex items-start gap-4 p-6 bg-slate-800/50 border border-slate-700 rounded-xl">
            <div className="text-emerald-400 mt-1">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 shrink-0">
                {format.icon}
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-slate-200">{format.title}</h3>
              {format.title.includes("расписанию") && <p className="text-sm text-slate-400 mt-1">Выпускной проект необходимо сдать через 2 месяца после старта</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LearningFormat;
