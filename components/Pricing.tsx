
import React from 'react';

const tiers = [
  {
    name: "Базовый",
    earlyPrice: "5 000 ₽",
    regularPrice: "8 000 ₽",
    features: ["Видеоуроки", "Чат", "Доступ навсегда"]
  },
  {
    name: "Продвинутый",
    earlyPrice: "10 000 ₽",
    regularPrice: "15 000 ₽",
    features: ["Всё из 'Базового'", "Разборы работ", "Бонус-курс 'Нейропикс'"]
  },
  {
    name: "VIP",
    earlyPrice: "20 000 ₽",
    regularPrice: "30 000 ₽",
    features: ["Всё из 'Продвинутого'", "Личный разбор", "Упаковка профиля", "5 индивидуальных созвонов"]
  },
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-100">Тарифы и формы записи</h2>
      <p className="text-center text-slate-400 mt-2">Специальная цена для первых 10 учеников!</p>
      
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {tiers.map((tier, index) => (
          <div key={tier.name} className={`flex flex-col bg-slate-800/50 border border-slate-700 rounded-2xl p-8 transition-all duration-300 ${index === 1 ? 'border-violet-500 glow-shadow transform lg:scale-105' : 'hover:border-slate-600'}`}>
            <h3 className="text-2xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-emerald-400">{tier.name}</h3>
            
            <div className="text-center my-6">
              <p className="text-4xl font-bold text-white">{tier.earlyPrice}</p>
              <p className="text-slate-400 line-through">{tier.regularPrice}</p>
            </div>

            <ul className="space-y-3 text-slate-300 flex-grow">
              {tier.features.map(feature => (
                <li key={feature} className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-emerald-400 mr-2 mt-0.5 shrink-0">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <h3 className="text-2xl font-semibold text-slate-200">Записаться на курс</h3>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href="https://t.me/tolgsky" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto flex-1 px-8 py-4 bg-sky-500 text-white font-bold rounded-lg shadow-lg shadow-sky-500/30 transition-all duration-300 transform hover:scale-105 hover:bg-sky-400 active:scale-95 btn-glow">
            Telegram
          </a>
          <a href="https://vk.com/tolgsky" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto flex-1 px-8 py-4 bg-blue-600 text-white font-bold rounded-lg shadow-lg shadow-blue-600/30 transition-all duration-300 transform hover:scale-105 hover:bg-blue-500 active:scale-95 btn-glow">
            VK
          </a>
          <a href="https://wa.me/79062800393" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto flex-1 px-8 py-4 bg-emerald-500 text-white font-bold rounded-lg shadow-lg shadow-emerald-500/30 transition-all duration-300 transform hover:scale-105 hover:bg-emerald-400 active:scale-95 btn-glow">
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
