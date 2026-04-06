"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  CalendarDays,
  LayoutGrid,
  MonitorSmartphone,
  Newspaper,
  PenTool,
} from "lucide-react";

const portfolioItems = [
  {
    title: "Sites & plataformas digitais",
    desc: "Estruturas digitais pensadas para comunicar com clareza e converter com mais consistência.",
    img: "/images/slide1.png",
    tone: "dark",
    wide: true,
    icon: MonitorSmartphone,
  },
  {
    title: "Identidade visual e logomarca",
    desc: "Construção visual com percepção de valor, coerência e presença de marca.",
    img: "/images/about2.png",
    tone: "light",
    icon: PenTool,
  },
  {
    title: "Apps, interfaces e experiência",
    desc: "Soluções mobile e web app para retenção, conexão e operação mais inteligente.",
    img: "/images/slide2.png",
    tone: "light",
    icon: LayoutGrid,
  },
  {
    title: "Materiais gráficos, vídeos e campanhas",
    desc: "Peças, apresentações e assets para posicionamento, autoridade e crescimento.",
    img: "/images/slide3.png",
    tone: "light",
    wide: true,
    icon: Newspaper,
  },
];

const eventPillars = [
  "Planejamento estratégico",
  "Conferências e formações",
  "Networking com direção",
  "Lançamentos de produtos",
  "Produção completa",
  "Eventos híbridos e digitais",
];

const insightCards = [
  {
    tag: "Posicionamento",
    title: "Como uma marca deixa de parecer genérica e passa a ter peso.",
    desc: "Leitura de marca, oferta e mensagem para aumentar percepção de valor.",
  },
  {
    tag: "Escala",
    title: "Os gargalos que travam crescimento antes mesmo do tráfego.",
    desc: "Oferta confusa, execução sem prioridade e ausência de jornada clara.",
  },
  {
    tag: "Eventos",
    title: "Quando um evento deixa de ser custo e vira ativo de negócio.",
    desc: "Experiência, networking e posicionamento operando para gerar resultado.",
  },
];

export default function ShowcaseNarrative() {
  const rootRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".portfolio-head > *", {
        y: 42,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#portfolio",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".portfolio-card", {
        y: 64,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".portfolio-grid-stage",
          start: "top 82%",
          once: true,
        },
      });

      gsap.to(".portfolio-parallax", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: "#portfolio",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.from(".events-copy > *", {
        x: -48,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#eventos",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".events-visual", {
        x: 56,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#eventos",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".event-pill", {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".events-pillars",
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".blog-head > *", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#blog",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".insight-card", {
        y: 52,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".insights-grid",
          start: "top 84%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <section id="portfolio" className="section-spacing bg-dark bg-dots-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(20,115,230,0.10),transparent_24%),radial-gradient(circle_at_86%_22%,rgba(239,9,9,0.06),transparent_18%)]" />

        <div className="container mx-auto px-6 md:px-10 relative z-10">
          <div className="portfolio-head mb-12 md:mb-14">
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-accent"></span>
              <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-accent">Portfolio</p>
            </div>
            <div className="grid lg:grid-cols-[minmax(0,1fr)_360px] gap-8 items-end">
              <h2 className="text-[clamp(34px,5vw,68px)] leading-[0.94] font-bold tracking-tighter uppercase">
                O trabalho precisa provar a estratégia.
              </h2>
              <p className="text-soft-white/62 text-base md:text-lg leading-relaxed">
                Sites, apps, identidade visual, vídeos e materiais que ajudam a transformar presença em percepção de valor e crescimento.
              </p>
            </div>
          </div>

          <div className="portfolio-grid-stage grid md:grid-cols-2 gap-4 md:gap-5">
            {portfolioItems.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className={`portfolio-card overflow-hidden rounded-[2.8rem] border ${
                    item.wide ? "md:col-span-2" : ""
                  } ${item.tone === "dark" ? "border-white/8 bg-white/[0.03]" : "border-black/6 bg-soft-white text-dark"}`}
                >
                  <div className={`grid ${item.wide ? "lg:grid-cols-[1.05fr_0.95fr]" : ""}`}>
                    <div className={`relative overflow-hidden ${item.wide ? "min-h-[300px] md:min-h-[360px]" : "h-[260px]"}`}>
                      <img
                        src={item.img}
                        alt={item.title}
                        className="portfolio-parallax w-full h-[112%] object-cover"
                      />
                      <div className={`absolute inset-0 ${item.tone === "dark" ? "bg-[linear-gradient(90deg,rgba(5,5,5,0.18),rgba(5,5,5,0.55))]" : "bg-[linear-gradient(180deg,rgba(0,0,0,0.02),rgba(0,0,0,0.24))]"}`} />
                    </div>

                    <div className={`p-6 md:p-8 flex flex-col justify-between ${item.tone === "dark" ? "text-white" : "text-dark"}`}>
                      <div>
                        <div className={`w-12 h-12 rounded-2xl mb-5 flex items-center justify-center ${item.tone === "dark" ? "bg-white/8 border border-white/10 text-accent" : "bg-accent/10 border border-accent/15 text-accent"}`}>
                          <Icon size={22} />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold leading-tight">{item.title}</h3>
                        <p className={`mt-4 leading-relaxed ${item.tone === "dark" ? "text-soft-white/62" : "text-elite"}`}>
                          {item.desc}
                        </p>
                      </div>

                      <div className={`mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] ${item.tone === "dark" ? "text-soft-white/45" : "text-neutral-500"}`}>
                        Construção personalizada <ArrowUpRight size={14} />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="eventos" className="section-spacing relative overflow-hidden bg-dark bg-mesh-dark">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-10 xl:gap-16 items-center">
            <div className="events-copy">
              <div className="flex items-center gap-4 mb-5">
                <span className="h-px w-10 bg-[var(--brand-red)]"></span>
                <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-[var(--brand-red)]">Eventos</p>
              </div>

              <h2 className="text-[clamp(34px,5vw,64px)] leading-[0.95] font-bold tracking-tighter uppercase mb-6">
                Eventos que conectam, posicionam e geram negócios.
              </h2>

              <p className="text-soft-white/65 text-lg md:text-xl leading-relaxed mb-8">
                A Imparis trata evento como ferramenta estratégica de crescimento. Planejamos do conceito à operação para fortalecer marca, gerar conexão e abrir oportunidade real.
              </p>

              <div className="events-pillars grid sm:grid-cols-2 gap-3 mb-8">
                {eventPillars.map((item) => (
                  <div key={item} className="event-pill rounded-[1.5rem] border border-white/8 bg-white/[0.03] px-4 py-4 text-sm font-medium text-soft-white/75">
                    {item}
                  </div>
                ))}
              </div>

              <a
                href="#contato"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-red)] px-8 py-4 text-sm font-bold text-white shadow-[0_18px_50px_rgba(239,9,9,0.2)] transition-transform hover:scale-[1.02]"
              >
                Organizar um evento <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="events-visual">
              <div className="relative rounded-[3rem] overflow-hidden border border-white/8 glass-premium p-4 md:p-5">
                <div className="rounded-[2.4rem] overflow-hidden h-[420px] md:h-[520px]">
                  <img
                    src="/images/about3.png"
                    alt="Eventos e networking Imparis"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="absolute left-7 right-7 bottom-7 rounded-[2rem] border border-white/10 bg-black/45 backdrop-blur-xl p-5 md:p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-2xl bg-[var(--brand-red)]/12 border border-[var(--brand-red)]/18 text-[var(--brand-red)] flex items-center justify-center">
                      <CalendarDays size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[var(--brand-red)]">Experiência + estratégia</p>
                      <p className="text-white font-bold">Do corporativo ao híbrido</p>
                    </div>
                  </div>
                  <p className="text-soft-white/65 leading-relaxed">
                    Conferências, formações, lançamentos e encontros de networking com execução completa e objetivo comercial claro.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="blog" className="section-spacing relative overflow-hidden bg-soft-white text-dark rounded-[5rem] mx-4 md:mx-10 my-10 bg-dots">
        <div className="container mx-auto px-6 md:px-10">
          <div className="blog-head mb-10 md:mb-12">
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-accent"></span>
              <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-accent">Blog</p>
            </div>
            <div className="grid lg:grid-cols-[minmax(0,1fr)_360px] gap-8 items-end">
              <h2 className="text-[clamp(32px,4.6vw,60px)] leading-[0.96] font-bold tracking-tighter">
                Conteúdo estratégico para empresários, empreendedores e profissionais liberais.
              </h2>
              <p className="text-neutral-500 text-base md:text-lg leading-relaxed">
                O blog ainda está a ganhar forma, mas a linha editorial já é clara: posicionamento, estrutura e crescimento com inteligência.
              </p>
            </div>
          </div>

          <div className="insights-grid grid md:grid-cols-3 gap-4">
            {insightCards.map((card) => (
              <article key={card.title} className="insight-card rounded-[2.25rem] border border-black/6 bg-white/80 px-6 py-7 shadow-[0_18px_40px_rgba(0,0,0,0.05)]">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/12 text-accent flex items-center justify-center mb-5">
                  <Newspaper size={20} />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[var(--brand-red)] mb-3">{card.tag}</p>
                <h3 className="text-2xl font-bold leading-tight">{card.title}</h3>
                <p className="mt-4 text-elite leading-relaxed">{card.desc}</p>
                <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">Em breve</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
