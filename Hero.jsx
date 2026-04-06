"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight, Globe, MoveRight } from "lucide-react";
import HeroSlideshow from "./HeroSlideshow";

const heroStats = [
  { value: "03", label: "paises em operacao" },
  { value: "08", label: "frentes integradas" },
  { value: "360°", label: "visao estrategica" },
];

const heroProofPoints = [
  {
    label: "Presenca que converte",
    copy: "Sites, apps e CRM pensados para captar, organizar e fechar melhor.",
  },
  {
    label: "Marca com direcao",
    copy: "Branding, posicionamento e social media com intencao comercial clara.",
  },
  {
    label: "Escala com controle",
    copy: "Trafego, lancamentos e eventos dentro da mesma estrategia de crescimento.",
  },
];

const heroClusters = [
  {
    label: "Base digital",
    title: "Sites, apps e CRM",
    copy: "Estrutura para captar, organizar e converter com mais clareza.",
  },
  {
    label: "Aquisicao",
    title: "Trafego e posicionamento",
    copy: "Marca forte para atrair a pessoa certa e elevar o valor percebido.",
  },
  {
    label: "Experiencia",
    title: "Lancamentos e eventos",
    copy: "Digital e presencial dentro da mesma logica comercial.",
  },
];

const heroMarqueeItems = [
  "ESTRATEGIA PARA NEGOCIOS QUE QUEREM CRESCER",
  "SITES, APPS, CRM, TRAFEGO E EVENTOS",
  "PORTUGAL / SUICA / BRASIL",
  "POSICIONAMENTO, CONVERSAO E ESCALA",
];

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.from(".hero-eyebrow", {
        y: 24,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          ".hero-kicker",
          {
            y: 18,
            opacity: 0,
            duration: 0.65,
          },
          "-=0.4"
        )
        .from(
          ".hero-line",
          {
            y: 56,
            opacity: 0,
            duration: 0.9,
            stagger: 0.08,
          },
          "-=0.2"
        )
        .from(
          ".hero-copy",
          {
            y: 26,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.35"
        )
        .from(
          ".hero-actions > *",
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
          },
          "-=0.3"
        )
        .from(
          ".hero-proof-item",
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
          },
          "-=0.35"
        )
        .from(
          ".hero-metric",
          {
            y: 22,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
          },
          "-=0.2"
        )
        .from(
          ".hero-visual-shell",
          {
            x: 40,
            opacity: 0,
            duration: 0.95,
          },
          "-=0.8"
        )
        .from(
          ".hero-floating",
          {
            scale: 0.86,
            opacity: 0,
            duration: 0.55,
            stagger: 0.1,
          },
          "-=0.55"
        )
        .from(
          ".hero-frame-card",
          {
            y: 18,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
          },
          "-=0.45"
        );

      gsap.to(".hero-orb-a", {
        x: 18,
        y: -24,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-orb-b", {
        x: -16,
        y: 22,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center pt-28 md:pt-32 pb-28 md:pb-32 overflow-hidden bg-[#000000]"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#000000]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(255,255,255,0.05),transparent_24%),radial-gradient(circle_at_82%_22%,rgba(255,255,255,0.04),transparent_18%),radial-gradient(circle_at_58%_78%,rgba(255,255,255,0.03),transparent_24%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_30%,transparent_70%,rgba(255,255,255,0.02))]" />

        <div className="absolute inset-0 opacity-[0.08]">
          <div className="absolute top-1/2 left-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 bg-[url('https://www.transparenttextures.com/patterns/world-map.png')] bg-center bg-no-repeat bg-contain" />
        </div>

        <div className="absolute inset-0 bg-dots-dark opacity-70" />
        <div className="hero-orb-a absolute -top-10 left-[8%] h-56 w-56 rounded-full bg-white/[0.04] blur-[90px]" />
        <div className="hero-orb-b absolute bottom-[8%] right-[4%] h-64 w-64 rounded-full bg-white/[0.03] blur-[110px]" />
      </div>

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <div className="grid lg:grid-cols-[minmax(0,1.16fr)_minmax(420px,0.84fr)] gap-12 xl:gap-16 items-start">
          <div className="max-w-[760px] pt-4 md:pt-10 text-left">
            <div className="hero-eyebrow mb-7 inline-flex items-center gap-4 px-5 py-2.5 glass rounded-full">
              <div className="flex gap-2">
                <span title="Portugal" className="text-lg">🇵🇹</span>
                <span title="Suica" className="text-lg">🇨🇭</span>
                <span title="Brasil" className="text-lg">🇧🇷</span>
              </div>
              <div className="h-4 w-px bg-white/20" />
              <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-white/70">
                <Globe size={12} /> Portugal, Suica e Brasil
              </span>
            </div>

            <p className="hero-kicker mb-5 text-[11px] font-bold uppercase tracking-[0.34em] text-soft-white/35">
              Agencia de solucoes estrategicas para negocios
            </p>

            <div className="mb-8">
              <div className="hero-line text-[clamp(42px,6.4vw,96px)] leading-[0.9] font-extrabold uppercase tracking-[-0.05em]">
                Estrategia para
              </div>
              <div className="hero-line text-[clamp(42px,6.4vw,96px)] leading-[0.9] font-extrabold uppercase tracking-[-0.05em]">
                estruturar,
              </div>
              <div className="hero-line text-[clamp(42px,6.4vw,96px)] leading-[0.9] font-extrabold tracking-[-0.05em] text-white italic">
                vender mais
              </div>
              <div className="hero-line text-[clamp(42px,6.4vw,96px)] leading-[0.9] font-extrabold uppercase tracking-[-0.05em]">
                e escalar negocios
              </div>
            </div>

            <p className="hero-copy mb-10 max-w-[680px] text-lg md:text-[22px] font-light leading-relaxed text-muted">
              A Imparis organiza presenca digital, aquisicao, posicionamento e experiencias de marca dentro da mesma logica comercial. Menos improviso, mais clareza de negocio, conversao e escala.
            </p>

            <div className="hero-actions flex flex-col sm:flex-row gap-4 sm:gap-5 items-start sm:items-center mb-8">
              <a
                href="#contato"
                className="bg-[#000000] border border-white/14 text-white px-9 py-[18px] rounded-full font-bold text-sm hover:bg-white hover:text-black transition-all duration-500 flex items-center gap-3 group shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
              >
                Marcar diagnostico estrategico
                <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform" />
              </a>

              <a
                href="#servicos"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-soft-white/60 hover:text-white transition-colors"
              >
                Ver solucoes <MoveRight size={16} />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 mb-7 max-w-[720px]">
              {heroProofPoints.map((item) => (
                <div
                  key={item.label}
                  className="hero-proof-item rounded-[2rem] border border-white/10 bg-[#000000] px-5 py-5 shadow-[0_18px_50px_rgba(0,0,0,0.35)]"
                >
                  <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-white/46">
                    {item.label}
                  </p>
                  <p className="text-sm leading-relaxed text-soft-white/68">
                    {item.copy}
                  </p>
                </div>
              ))}
            </div>

            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-16 bg-white/20" />
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-soft-white/42">
                Texto principal na esquerda
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 max-w-[720px]">
              {heroStats.map((item) => (
                <div
                  key={item.label}
                  className="hero-metric rounded-[1.8rem] border border-white/10 bg-[#000000] px-5 py-5"
                >
                  <p className="text-3xl md:text-4xl font-black leading-none text-white">{item.value}</p>
                  <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.2em] text-soft-white/40">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual-shell relative w-full max-w-[560px] lg:ml-auto lg:pt-6">
            <div className="hero-floating absolute left-2 top-10 z-20 rounded-full border border-white/10 bg-black/45 backdrop-blur-xl px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-soft-white/65">
              Equipa multi-pais
            </div>
            <div className="hero-floating absolute right-2 top-0 z-20 rounded-full border border-white/10 bg-[#000000] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
              Digital + presencial
            </div>
            <div className="hero-floating absolute left-6 bottom-6 z-20 rounded-[1.6rem] border border-white/10 bg-black/55 backdrop-blur-xl px-4 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-soft-white/62">
              Marca / Conversao / Escala
            </div>

            <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#000000] p-4 md:p-5 shadow-[0_35px_90px_rgba(0,0,0,0.6)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_12%,rgba(255,255,255,0.05),transparent_28%),radial-gradient(circle_at_82%_18%,rgba(255,255,255,0.03),transparent_24%)]" />

              <div className="relative rounded-[2.4rem] border border-white/10 bg-[#000000] px-4 pt-4 pb-4 md:px-5 md:pt-5 md:pb-5">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/6">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/75" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-soft-white/38">
                      Ecossistema Imparis
                    </p>
                  </div>

                  <div className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.24em] text-soft-white/42">
                    Diagnostico / Execucao / Escala
                  </div>
                </div>

                <div className="grid gap-5 pt-5 items-stretch">
                  <div className="min-w-0">
                    <HeroSlideshow />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {heroClusters.map((item) => (
                      <div
                        key={item.title}
                        className="hero-frame-card rounded-[1.8rem] border border-white/10 bg-[#000000] px-4 py-4"
                      >
                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-white/46">
                          {item.label}
                        </p>
                        <h3 className="mb-2 text-base md:text-lg font-bold leading-tight text-white">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-soft-white/55">
                          {item.copy}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden border-y border-white/5 py-4 bg-white/[0.02]">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...heroMarqueeItems, ...heroMarqueeItems].map((item, index) => (
            <p
              key={`${item}-${index}`}
              className="mx-20 text-sm font-medium uppercase tracking-[0.3em] text-soft-white/38"
            >
              {item}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
