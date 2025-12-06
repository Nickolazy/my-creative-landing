import React, { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';

interface Project {
  id: string;
  title: string;
  category: string;
  color: string; // Для фона, пока нет картинок
}

interface Props {
  projects: Project[];
}

export const HorizontalScene: React.FC<Props> = ({ projects }) => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const container = containerRef.current;
    if (!container) return;

    // Вычисляем, насколько нужно сдвинуть контейнер влево.
    // Общая ширина секций - ширина экрана.
    const scrollAmount = container.scrollWidth - window.innerWidth;

    gsap.to(container, {
      x: -scrollAmount, // Двигаем влево
      ease: "none", // Линейно, без ускорений, так как мы привязаны к скроллу
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top top", // Когда верх секции касается верха экрана
        end: `+=${scrollAmount + 1000}`, // Длина скролла (чем больше число, тем медленнее скролл)
        pin: true, // "Приклеить" секцию
        scrub: 1, // Плавная привязка (1 сек задержки для мягкости)
        invalidateOnRefresh: true, // Пересчитывать при ресайзе окна
      }
    });

  }, { scope: triggerRef });

  return (
    // Внешний триггер (Wrapper)
    <div ref={triggerRef} className="relative h-screen overflow-hidden bg-black text-white">

      {/* Заголовок, который стоит на месте (абсолют) */}
      <div className="absolute top-8 left-8 md:top-12 md:left-12 z-20 mix-blend-difference">
        <h2 className="text-4xl font-bold tracking-tighter">Selected Works</h2>
        <p className="opacity-60 text-sm mt-2">Scroll to explore</p>
      </div>

      {/* Двигающийся контейнер */}
      <div
        ref={containerRef}
        className="flex h-full w-fit" // w-fit важен, чтобы flex растягивался
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="relative h-full w-[80vw] md:w-[60vw] lg:w-[45vw] flex items-center justify-center border-r border-white/10"
            // Чередуем фоны для наглядности (в реале тут будут картинки)
            style={{ backgroundColor: project.color }}
          >
            <div className="p-10 transform transition-transform duration-500 hover:scale-105">
              <span className="block text-xs font-mono opacity-50 mb-2">
                0{index + 1} / {project.category}
              </span>
              <h3 className="text-5xl md:text-7xl font-bold leading-none">
                {project.title}
              </h3>
              <button className="mt-8 px-6 py-3 border border-white/30 rounded-full text-sm hover:bg-white hover:text-black transition-colors">
                View Case
              </button>
            </div>
          </div>
        ))}

        {/* Последний пустой блок, чтобы был отступ в конце */}
        <div className="w-[20vw] h-full bg-black flex items-center justify-center">
          <span className="text-xl font-mono">End of Gallery</span>
        </div>
      </div>
    </div>
  );
};
