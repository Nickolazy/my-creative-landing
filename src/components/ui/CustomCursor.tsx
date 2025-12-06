import React, { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

export const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Если устройство тачскрин, не рендерим логику
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = cursorRef.current;
    const follower = followerRef.current;

    // quickTo - оптимизированная функция GSAP для частых обновлений (60fps+)
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power3" });

    // Фолловер (кольцо) движется чуть медленнее
    const xToFollower = gsap.quickTo(follower, "x", { duration: 0.3, ease: "power3" });
    const yToFollower = gsap.quickTo(follower, "y", { duration: 0.3, ease: "power3" });

    const onMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      xToFollower(e.clientX);
      yToFollower(e.clientY);
    };

    // Добавляем эффект увеличения при наведении на ссылки/кнопки
    const onHoverStart = () => {
      gsap.to(cursor, { scale: 0.5, duration: 0.2 });
      gsap.to(follower, { scale: 3, opacity: 0.5, backgroundColor: '#FF4D00', duration: 0.2 });
    };

    const onHoverEnd = () => {
      gsap.to(cursor, { scale: 1, duration: 0.2 });
      gsap.to(follower, { scale: 1, opacity: 1, backgroundColor: 'transparent', duration: 0.2 });
    };

    window.addEventListener('mousemove', onMouseMove);

    // Делегирование событий для hover-эффектов
    const clickables = document.querySelectorAll('a, button, input');
    clickables.forEach(el => {
      el.addEventListener('mouseenter', onHoverStart);
      el.addEventListener('mouseleave', onHoverEnd);
    });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      clickables.forEach(el => {
        el.removeEventListener('mouseenter', onHoverStart);
        el.removeEventListener('mouseleave', onHoverEnd);
      });
    };
  }, []);

  return (
    <>
      {/* Основная точка */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[100] mix-blend-difference hidden md:block"
      />
      {/* Кольцо преследования */}
      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-8 h-8 -ml-3 -mt-3 border border-white rounded-full pointer-events-none z-[99] mix-blend-difference hidden md:block"
      />
    </>
  );
};
