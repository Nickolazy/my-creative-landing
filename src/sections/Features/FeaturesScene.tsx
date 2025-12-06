import React, { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { cn } from '@/lib/utils';

interface Feature {
  title: string;
  desc: string;
  icon: string;
}

interface Props {
  features: Feature[];
}

export const FeaturesScene: React.FC<Props> = ({ features }) => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Безопасная проверка наличия контейнера
    if (!container.current) return;

    // 1. Анимация заголовка (используем fromTo для надежности)
    gsap.fromTo('.section-header',
      {
        y: 50,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 60%",
          toggleActions: "play none none reverse",
        }
      }
    );

    // 2. Анимация карточек
    // ВАЖНО: Используем .fromTo вместо .from
    // ВАЖНО: Передаем строку '.feature-item', scope внизу сам ограничит поиск
    gsap.fromTo('.feature-item',
      {
        y: 100,
        opacity: 0 // Начальное состояние (всегда скрыто)
      },
      {
        y: 0,
        opacity: 1, // Конечное состояние (всегда видно)
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 75%",
          // markers: true, // Раскомментируйте, если анимация всё ещё не стартует
          toggleActions: "play none none reverse",
        }
      }
    );

  }, { scope: container }); // <--- Scope делает магию с селекторами внутри

  return (
    <div ref={container} className="py-24 px-4 md:px-8 bg-white text-black min-h-[50vh]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="section-header opacity-0 will-change-transform mb-16 max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            Технологическое превосходство
          </h2>
          <p className="text-lg text-gray-600">
            Мы используем стек технологий, который обеспечивает максимальную скорость
            и безупречный User Experience.
          </p>
        </div>

        {/* Grid */}
        <div className="grid-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => (
            <div
              key={idx}
              // opacity-0 в классе — хорошая практика, чтобы избежать мелькания до загрузки JS
              className={cn(
                "feature-item opacity-0 will-change-transform",
                "p-8 border border-gray-200 rounded-2xl bg-gray-50",
                "hover:border-black/20 hover:shadow-lg transition-all duration-300"
              )}
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
