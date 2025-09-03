
import React from 'react';

const points = [
    "Контент работает на продажи — без выгорания и найма команды",
    "Освободишь десятки часов для ключевых задач бизнеса",
    "Результат — поток клиентов, а не просто публикации",
    "Всё под контролем: твой голос, твой бизнес, твой стиль, твоя стратегия, полная автоматизация"
];

const FinalCTA: React.FC = () => {
    return (
        <section className="py-20 text-center">
            <div className="max-w-3xl mx-auto">
                <div className="space-y-4">
                    {points.map((point, index) => (
                        <p key={index} className="text-xl text-slate-300">{point}</p>
                    ))}
                </div>
                
                <p className="mt-12 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-emerald-400">
                    Готовы включить блог на автопилот?
                </p>
                <p className="mt-2 text-slate-400">
                    Заполните заявку и получите доступ к курсу!
                </p>

                <div className="mt-10">
                    <a href="https://t.me/tolgsky" target="_blank" rel="noopener noreferrer" className="inline-block px-10 py-4 bg-violet-600 text-white font-semibold rounded-lg shadow-lg shadow-violet-600/30 transition-all duration-300 transform hover:scale-105 hover:bg-violet-500 active:scale-95 btn-glow">
                        Связаться в Telegram
                    </a>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
