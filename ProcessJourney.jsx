"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, BarChart3, Check, Target, TrendingUp } from "lucide-react";

const journeySteps = [
  {
    n: "01",
    eyebrow: "Leitura do negócio",
    title: "Diagnóstico do negócio",
    desc: "Antes de falar em site, campanha ou automação, lemos oferta, operação, posicionamento e gargalos para entender onde o crescimento está a travar.",
    keyline: "Mapeamento comercial e estrutural",
    pill: "Base comercial",
    tone: "blue",
  },
  {
    n: "02",
    eyebrow: "Direção e prioridade",
    title: "Definição de estratégia",
    desc: "Transformamos análise em rota. Definimos mensagem, canais, sequência de execução e o que realmente merece prioridade agora.",
    keyline: "Mensagem, canais e prioridade de execução",
    pill: "Roadmap",
    tone: "blue",
  },
  {
    n: "03",
    eyebrow: "Peças e sistema",
    title: "Desenvolvimento das soluções",
    desc: "Entram em cena os ativos certos: site, app, CRM, tráfego ou estrutura comercial, sempre ligados a uma lógica de conversão.",
    keyline: "Peças e sistemas orientados à conversão",
    pill: "Execução",
    tone: "blue",
  },
  {
    n: "04",
    eyebrow: "Ativação real",
    title: "Implementação",
    desc: "Colocamos tudo em operação com coerência, integração e velocidade, sem deixar estratégia morrer na apresentação.",
    keyline: "Operação com presença e consistência",
    pill: "Go live",
    tone: "red",
  },
  {
    n: "05",
    eyebrow: "Ajuste e escala",
    title: "Otimização contínua",
    desc: "Acompanhamos sinais, corrigimos atrito e refinamos o que foi lançado para o crescimento continuar saudável e previsível.",
    keyline: "Ajuste fino para não perder tração",
    pill: "ROI",
    tone: "blue",
  },
];

const outcomeMetrics = [
  { value: "05", label: "etapas conectadas" },
  { value: "360°", label: "leitura do negócio" },
  { value: "ROI", label: "ajuste contínuo" },
];

const outcomes = [
  {
    title: "Previsibilidade comercial",
    desc: "Substituímos improviso por uma estrutura de aquisição e conversão mais clara, mensurável e repetível.",
    icon: BarChart3,
    wide: true,
  },
  {
    title: "Autoridade de marca",
    desc: "Posicionamos o negócio com mais peso, coerência visual e mensagem suficiente para sustentar percepção de valor.",
    icon: Target,
  },
  {
    title: "Escala sustentável",
    desc: "Criamos base técnica e comercial para crescer sem romper a operação nem depender de esforço desorganizado.",
    icon: TrendingUp,
  },
];

export default function ProcessJourney() {
  const rootRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".method-copy > *", {
        x: -48,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".method-stage",
          start: "top 78%",
          once: true,
        },
      });

      gsap.fromTo(
        ".method-line",
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".method-timeline",
            start: "top 76%",
            end: "bottom 72%",
            scrub: true,
          },
        }
      );

      gsap.utils.toArray(".method-step").forEach((step) => {
        const badge = step.querySelector(".method-badge");

        gsap.from(step, {
          x: 72,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: step,
            start: "top 84%",
            once: true,
          },
        });

        if (badge) {
          gsap.from(badge, {
            scale: 0.6,
            opacity: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: step,
              start: "top 84%",
              once: true,
            },
          });
        }
      });

      gsap.from(".results-heading > *", {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".results-stage",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".result-metric", {
        y: 48,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".results-metrics",
          start: "top 84%",
          once: true,
        },
      });

      gsap.from(".result-strip", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".results-stage",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".result-card", {
        y: 56,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".results-cards",
          start: "top 84%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <section id="processo" className="section-spacing relative overflow-hidden bg-dark bg-dots-dark">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_22%,rgba(20,115,230,0.12),transparent_28%),radial-gradient(circle_at_85%_18%,rgba(239,9,9,0.08),transparent_20%),radial-gradient(circle_at_72%_78%,rgba(20,115,230,0.10),transparent_30%)]" />

        <div className="container mx-auto px-6 md:px-10 relative z-10">
          <div className="method-stage grid lg:grid-cols-[360px_minmax(0,1fr)] gap-10 xl:gap-16 items-start">
            <div className="method-copy lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-4 mb-6">
                <span className="h-px w-10 bg-accent"></span>
                <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-accent">Como trabalhamos</span>
              </div>

              <h2 className="max-w-[10.5ch] text-[clamp(34px,4.6vw,64px)] leading-[0.9] font-bold tracking-[-0.03em] uppercase">
                Estratégia primeiro.{" "}
                <span className="block text-accent italic font-medium normal-case leading-[0.95] mt-2 md:mt-1">
                  Execução
                </span>{" "}
                depois.
              </h2>

              <p className="mt-6 text-soft-white/68 text-lg md:text-xl leading-relaxed">
                O roteiro da Imparis é simples: diagnóstico, estratégia, desenvolvimento, implementação e otimização. Cada etapa existe para organizar o negócio antes de escalar.
              </p>

              <div className="mt-8 rounded-[2.5rem] border border-white/8 bg-white/[0.03] p-6 md:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-[var(--brand-red)] mb-4">O que este método corrige</p>
                <div className="space-y-3">
                  {[
                    "Menos improviso comercial",
                    "Mais clareza de oferta",
                    "Mensagem, execução e tecnologia alinhadas",
                  ].map((item) => (
                    <div key={item} className="rounded-[1.4rem] border border-white/6 bg-black/20 px-4 py-4 flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full border border-white/8 bg-white/[0.05] text-accent flex items-center justify-center shrink-0">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      <p className="text-sm font-medium text-soft-white/78">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="method-timeline relative pl-12 md:pl-16">
              <div className="absolute left-[18px] md:left-6 top-8 bottom-8 w-px bg-white/10"></div>
              <div className="method-line absolute left-[18px] md:left-6 top-8 bottom-8 w-px bg-gradient-to-b from-accent via-accent to-[var(--brand-red)]"></div>

              <div className="space-y-5">
                {journeySteps.map((step, index) => (
                  <article
                    key={step.n}
                    className={`method-step relative rounded-[2.4rem] border px-5 py-5 md:px-7 md:py-7 ${
                      index === 0
                        ? "border-accent/20 bg-[linear-gradient(180deg,rgba(20,115,230,0.14),rgba(255,255,255,0.03))]"
                        : step.tone === "red"
                          ? "border-[var(--brand-red)]/18 bg-[linear-gradient(180deg,rgba(239,9,9,0.09),rgba(255,255,255,0.03))]"
                          : "border-white/8 bg-white/[0.03]"
                    }`}
                  >
                    <div className="method-badge absolute left-[-40px] md:left-[-52px] top-8 w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 bg-dark text-white flex items-center justify-center text-sm md:text-base font-black shadow-[0_14px_30px_rgba(0,0,0,0.28)]">
                      {step.n}
                    </div>

                    <div className="flex flex-col gap-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className={`text-[10px] font-bold uppercase tracking-[0.28em] mb-3 ${step.tone === "red" ? "text-[var(--brand-red)]" : "text-accent"}`}>
                            {step.eyebrow}
                          </p>
                          <h3 className={`font-bold leading-[1.02] tracking-tight ${index === 0 ? "text-3xl md:text-4xl" : "text-2xl md:text-[30px]"}`}>
                            {step.title}
                          </h3>
                        </div>

                        <span className="hidden md:inline-flex rounded-full border border-white/8 bg-black/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-soft-white/40 shrink-0">
                          {step.pill}
                        </span>
                      </div>

                      <p className={`${index === 0 ? "text-soft-white/68 text-lg md:text-xl max-w-2xl" : "text-soft-white/60 text-base"} leading-relaxed`}>
                        {step.desc}
                      </p>

                      <div className="pt-5 border-t border-white/6">
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-soft-white/38">
                          {step.keyline}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-spacing relative overflow-hidden bg-soft-white text-dark rounded-[5rem] mx-4 md:mx-10 my-10 bg-dots">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(20,115,230,0.10),transparent_22%),radial-gradient(circle_at_88%_16%,rgba(239,9,9,0.08),transparent_18%),radial-gradient(circle_at_72%_78%,rgba(20,115,230,0.08),transparent_24%)]" />

        <div className="container mx-auto px-6 md:px-10 relative z-10">
          <div className="results-stage grid lg:grid-cols-[340px_minmax(0,1fr)] gap-10 xl:gap-16 items-start">
            <div className="results-heading">
              <div className="inline-flex items-center gap-4 mb-6">
                <span className="h-px w-10 bg-[var(--brand-red)]"></span>
                <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-[var(--brand-red)]">O que isso gera</span>
              </div>

              <h2 className="text-[clamp(34px,4.6vw,64px)] leading-[0.95] font-bold tracking-tighter">
                Resultado não nasce de improviso.
              </h2>

              <p className="mt-6 text-elite text-lg md:text-xl leading-relaxed">
                Quando a base está certa, a empresa ganha clareza de posicionamento, previsibilidade comercial e estrutura para crescer com mais consistência.
              </p>

              <a
                href="#contato"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-bold text-white shadow-[0_18px_50px_rgba(20,115,230,0.22)] transition-transform hover:scale-[1.02]"
              >
                Agendar diagnóstico <ArrowUpRight size={16} />
              </a>
            </div>

            <div>
              <div className="results-metrics grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                {outcomeMetrics.map((metric) => (
                  <div key={metric.label} className="result-metric rounded-[2rem] border border-black/6 bg-white/80 px-5 py-6 md:px-6 md:py-7 shadow-[0_18px_40px_rgba(0,0,0,0.05)]">
                    <p className="text-4xl md:text-5xl font-black text-dark leading-none">{metric.value}</p>
                    <div className="mt-4 h-1 w-10 rounded-full bg-accent"></div>
                    <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-500">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="result-strip h-2 rounded-full bg-[linear-gradient(90deg,#1473e6_0%,#1473e6_60%,#ef0909_100%)] mb-6"></div>

              <div className="results-cards grid md:grid-cols-2 gap-4">
                {outcomes.map((item) => {
                  const Icon = item.icon;

                  return (
                    <article
                      key={item.title}
                      className={`result-card rounded-[2.25rem] border p-6 md:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.06)] ${
                        item.wide
                          ? "md:col-span-2 border-dark/8 bg-dark text-white"
                          : "border-black/6 bg-white/85"
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${item.wide ? "bg-white/8 text-accent border border-white/10" : "bg-accent/10 text-accent border border-accent/12"}`}>
                        <Icon size={22} />
                      </div>

                      <h3 className={`text-2xl md:text-3xl font-bold leading-tight ${item.wide ? "max-w-xl" : ""}`}>
                        {item.title}
                      </h3>

                      <p className={`mt-4 leading-relaxed ${item.wide ? "text-soft-white/65 max-w-2xl text-lg" : "text-elite text-base"}`}>
                        {item.desc}
                      </p>

                      {item.wide ? (
                        <div className="mt-6 flex flex-wrap gap-3">
                          {["Oferta mais clara", "Jornada mais coerente", "Execução com prioridade"].map((pill) => (
                            <span key={pill} className="rounded-full border border-white/8 bg-white/[0.04] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-soft-white/60">
                              {pill}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
