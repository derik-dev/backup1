"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    url: "/images/slide1.png",
    title: "Sites estratégicos",
    cat: "Máquinas de conversão",
  },
  {
    id: 2,
    url: "/images/slide2.png",
    title: "Apps & web apps",
    cat: "Retenção e experiência",
  },
  {
    id: 3,
    url: "/images/slide3.png",
    title: "Eventos e posicionamento",
    cat: "Marca com presença",
  },
];

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const nextSlide = useCallback(() => {
    setIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(nextSlide, 4200);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, nextSlide]);

  const getCardStyle = (idx) => {
    const offset = (idx - index + slides.length) % slides.length;

    if (offset === 0) {
      return {
        zIndex: 30,
        x: 0,
        scale: 1,
        rotate: 0,
        opacity: 1,
        filter: "blur(0px)",
      };
    }

    if (offset === 1) {
      return {
        zIndex: 20,
        x: "34%",
        scale: 0.86,
        rotate: 8,
        opacity: 0.56,
        filter: "blur(1px)",
      };
    }

    return {
      zIndex: 10,
      x: "-34%",
      scale: 0.82,
      rotate: -10,
      opacity: 0.4,
      filter: "blur(2px)",
    };
  };

  const activeSlide = slides[index];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full pt-4 md:pt-5 pb-2"
    >
      <div className="relative h-[390px] md:h-[470px] flex items-center justify-center overflow-visible">
        {slides.map((slide, idx) => {
          const style = getCardStyle(idx);

          return (
            <motion.button
              key={slide.id}
              type="button"
              initial={false}
              animate={style}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute h-[330px] w-[220px] sm:h-[360px] sm:w-[250px] md:h-[420px] md:w-[300px] rounded-[2.4rem] overflow-hidden border border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.35)] text-left"
              onClick={() => setIndex(idx)}
            >
              <Image
                src={slide.url}
                alt={slide.title}
                fill
                sizes="(max-width: 640px) 220px, (max-width: 768px) 250px, 300px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.02),rgba(5,5,5,0.72))]" />
              <div className="absolute top-5 left-5 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-soft-white/70">
                {slide.cat}
              </div>
              <div className="absolute left-6 right-6 bottom-6">
                <h4 className="text-xl md:text-[28px] font-bold text-white leading-[1.02] uppercase tracking-tight">
                  {slide.title}
                </h4>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-soft-white/34">
            Slide {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-lg md:text-xl font-bold text-white tracking-tight">
            {activeSlide.title}
          </h4>
          <p className="mt-1 text-sm text-soft-white/52">
            {activeSlide.cat}
          </p>

          <div className="mt-4 flex items-center gap-2">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === index ? "w-10 bg-white" : "w-2 bg-white/18"
                }`}
                aria-label={`Ir para ${slide.title}`}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={prevSlide}
            className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all"
            aria-label="Slide anterior"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all"
            aria-label="Próximo slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
