
import React from 'react';

const testimonials = [
  {
    name: "Марина Заливная",
    link: "https://vk.com/marinazw",
    quote: "Это был отличный выбор для меня и будет отличным выбором для тех, кто хочет погрузиться в мир искусственного интеллекта и понять, как работают современные технологии. Узнала для себя очень много нового. Большое вам спасибо!",
    image: "https://picsum.photos/seed/marina/100/100",
  },
  {
    name: "Андрей Варфоломеев",
    link: "https://vk.com/varfolomeev_andrey",
    quote: "Просто, понятно и невероятно впечатляюще. Вы открыли мне мир ИИ. Оказывается достаточно настроить комп, написать пару фраз, накопипастить, а ИИ сам все сделает.",
    image: "https://picsum.photos/seed/andrey/100/100",
  },
  {
    name: "Николай Некрасов",
    link: "https://vk.com/id794017206",
    quote: "Рекомендую к покупке. Этот курс научит Вас создавать свой контент с использованием возможностей ИИ и это позволит Вам реализовать любые Ваши фантазии.",
    image: "https://picsum.photos/seed/nikolay/100/100",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="max-w-5xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-100">Отзывы</h2>
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="flex flex-col p-6 bg-slate-800/50 border border-slate-700 rounded-xl">
            <blockquote className="text-slate-300 flex-grow">"{testimonial.quote}"</blockquote>
            <div className="mt-6 flex items-center gap-4">
              <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover"/>
              <div>
                <a href={testimonial.link} target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-100 hover:text-violet-400 transition-colors">
                  {testimonial.name}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
