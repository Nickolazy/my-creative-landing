import React, { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { useGSAP } from '@gsap/react'

interface HeroSceneProps {
  title: string;
  subtitle: string;
  ctaText: string;
}

export const HeroScene: React.FC<HeroSceneProps> = ({ title, subtitle, ctaText }) => {
  // Используем scope ref, чтобы GSAP искал селекторы только внутри этого компонента
  const containerRef = useRef<HTMLDivElement>(null);

  // Refs для конкретных элементов не обязательны, если используем scope и селекторы,
  // но для типизации и точности лучше использовать их.
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.2 }); // Небольшая задержка, чтобы UI "устоялся"

    // 1. Анимация заголовка: выезд снизу + прозрачность
    tl.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1.2,
      skewY: 5, // Добавляет кинематографичности
    })
    // 2. Подзаголовок появляется чуть быстрее
    .from(textRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.8,
    }, "-=0.8") // Запускаем за 0.8сек до конца предыдущей анимации
    // 3. Кнопка "пружинит" в конце
    .from(btnRef.current, {
      scale: 0.8,
      opacity: 0,
      duration: 0.5,
      ease: "back.out(1.7)",
    }, "-=0.5");

  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center"
    >
      <h1
        ref={titleRef}
        // Mobile-first typography: на мобилках 4xl, на десктопе 7xl
        className="max-w-4xl text-4xl font-bold tracking-tighter text-white md:text-6xl lg:text-7xl will-change-transform"
      >
        {title}
      </h1>

      <p
        ref={textRef}
        className="max-w-xl mt-6 text-lg text-gray-300 md:text-xl leading-relaxed"
      >
        {subtitle}
      </p>

      <button
        ref={btnRef}
        className={cn(
          "mt-10 px-8 py-4 rounded-full font-medium text-black bg-white",
          "hover:bg-gray-200 transition-colors duration-300",
          "focus:outline-none focus:ring-2 focus:ring-white/50"
        )}
      >
        {ctaText}
      </button>
    </div>
  );
};
