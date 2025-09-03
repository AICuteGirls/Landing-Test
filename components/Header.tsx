
import React from 'react';

const Header: React.FC = () => {
  return (
    <section 
      className="h-screen min-h-[700px] flex items-center justify-center text-center px-4 relative overflow-hidden bg-slate-900"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{backgroundImage: "url('https://picsum.photos/seed/ai-chaos/1920/1080')", filter: 'blur(8px)'}}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-emerald-400">
          Блог на автомате
        </h1>
        <p className="mt-4 text-lg md:text-xl text-slate-300">
          Твой отдел продаж и команда маркетинга
        </p>
        <p className="mt-6 max-w-xl mx-auto text-slate-400">
          Получай заявки и новых клиентов благодаря системному контенту без найма и рутины — твой блог работает за тебя, даже когда ты занят бизнесом.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#pricing"
            className="w-full sm:w-auto px-8 py-3 bg-violet-600 text-white font-semibold rounded-lg shadow-lg shadow-violet-600/30 transition-all duration-300 transform hover:scale-105 hover:bg-violet-500 active:scale-95 btn-glow"
          >
            Записаться на курс
          </a>
          <a
            href="#program"
            className="w-full sm:w-auto px-8 py-3 bg-slate-700/50 text-slate-200 font-semibold rounded-lg border border-slate-600 backdrop-blur-sm transition-all duration-300 transform hover:scale-105 hover:bg-slate-700/80 active:scale-95"
          >
            Программа курса
          </a>
        </div>
      </div>
    </section>
  );
};

export default Header;
