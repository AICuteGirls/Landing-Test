
import React from 'react';

const results = [
  "Минимум 3 системных поста под свою нишу",
  "3 коротких видео с субтитрами и обработкой",
  "3 яркие нейрофото и обложки для видео",
  "Рабочий контент-план на месяц с креативными идеями",
  "Всё своими руками — без команды и подрядчиков"
];

const FinalResult: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100">Результаты</h2>
        <p className="mt-4 text-lg text-slate-400">Ты создашь:</p>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6">
        {results.map((result, index) => (
          <div key={index} className="flex items-center gap-4 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-emerald-400 shrink-0">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
            </svg>
            <span className="text-slate-300">{result}</span>
          </div>
        ))}
      </div>
      <p className="mt-10 text-center text-lg text-slate-300 font-medium">
        Будет не просто портфолио, а полностью готовый коммерческий блог — для себя или для клиента.
      </p>
    </section>
  );
};

export default FinalResult;
