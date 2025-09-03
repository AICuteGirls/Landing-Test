
import React, { useState } from 'react';

const modules = [
  { 
    title: "Темы и сценарии: генерация, упаковка, ИИ-ассистенты", 
    description: "Определение ниши, генерация идей, создание контент-плана. Написание постов в автоматическом режиме. Адаптация текстов под короткие видео." 
  },
  { 
    title: "Нейрофотосессии на телефоне: создание, обработка", 
    description: "Перевод промптов на английский. Создание базового изображения в Kling и ChatGPT. Пересадка лица, цветокоррекция и апскейл." 
  },
  { 
    title: "Видео: сценарий, съемка, оборудование, запись с первого дубля", 
    description: "Обзор оборудования. Работа с суфлёром. Съёмка видео с использованием Open Camera и петличного микрофона." 
  },
  { 
    title: "Мобильный монтаж: InShot, музыка, субтитры", 
    description: "Монтаж в InShot. Создание и редактирование субтитров. Экспорт видео без водяного знака." 
  },
  { 
    title: "Публикация: автоматизация постинга, оформление и описание", 
    description: "Подготовка постов и видео для публикации. Создание отложенных постов в социальных сетях." 
  },
  { 
    title: "Нейрфото и графический дизайн на ПК: Recraft, Krea, Fooocus", 
    description: "Работа в Recraft, Kling, Dreamina. Удаление водяных знаков. Пересадка лица в Deep Swapper. Доработка в Fooocus." 
  },
  { 
    title: "Продвинутый звук и CapCut (версия для ПК)", 
    description: "Запись звука на внешний микрофон. Постобработка в Adobe Audition. Монтаж в CapCut на компьютере." 
  },
  { 
    title: "Итоги + настройка личных ИИ-Ассистентов", 
    description: "Подведение итогов. Создание ассистентов под любые задачи. Планирование дальнейшего развития." 
  },
];

const AccordionItem: React.FC<{
  module: { title: string; description: string };
  isOpen: boolean;
  onClick: () => void;
  index: number;
}> = ({ module, isOpen, onClick, index }) => {
  return (
    <div className="border-b border-slate-700">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-5 px-6"
      >
        <span className="text-lg font-semibold text-slate-200"><span className="text-violet-400 mr-2">0{index+1}</span>{module.title}</span>
        <span className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-violet-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </span>
      </button>
      <div
        className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <p className="text-slate-400 pb-5 px-6">{module.description}</p>
        </div>
      </div>
    </div>
  );
};

const CourseProgram: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="program" className="max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-100">Программа курса</h2>
      <p className="text-center text-slate-400 mt-2">(1–2 месяца, 8 модулей)</p>
      <div className="mt-12 bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden">
        {modules.map((module, index) => (
          <AccordionItem
            key={index}
            index={index}
            module={module}
            isOpen={openIndex === index}
            onClick={() => handleClick(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default CourseProgram;
