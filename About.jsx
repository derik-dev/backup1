"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveRight, Phone, Target } from "lucide-react";
import styles from "./About.module.css";

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Animação do Mosaico (Lado Esquerdo)
      gsap.from(".reveal-mosaic", {
        scrollTrigger: {
          trigger: ".reveal-mosaic",
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out"
      });

      // Animação do Conteúdo (Lado Direito)
      gsap.from(".reveal-content", {
        scrollTrigger: {
          trigger: ".reveal-content",
          start: "top 80%",
        },
        x: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.aboutSection} id="agencia" ref={sectionRef}>
      <div className={styles.container}>
        {/* Lado Esquerdo: Mosaico de Imagens */}
        <div className={styles.mosaicWrapper}>
          <img 
            src="/images/about1.png" 
            alt="Imparis Team" 
            className={`${styles.imageTall} reveal-mosaic`}
          />
          <div className={styles.sideImages}>
            <img 
              src="/images/about2.png" 
              alt="Strategy session" 
              className={`${styles.imageSide} reveal-mosaic`}
            />
            <img 
              src="/images/about3.png" 
              alt="Creative designer" 
              className={`${styles.imageSide} reveal-mosaic`}
            />
          </div>
          
          <div className={`${styles.badgeCircle} reveal-mosaic`}>
            <span>Agência<br/>Negócios<br/>Imparis</span>
          </div>
        </div>

        {/* Lado Direito: Conteúdo e Roteiro */}
        <div className={styles.content}>
          <div className="reveal-content">
            <div className={styles.tagline}>Sobre Nossa Agência</div>
            <h2 className={styles.title}>
              Não somos uma <span>agência comum</span>
            </h2>
          </div>

          <p className={`${styles.description} reveal-content`}>
            A Imparis nasce com um propósito claro: ajudar empresários a organizarem, estruturarem e escalarem os seus negócios com inteligência.
            <br /><br />
            Mais do que executar tarefas, mergulhamos no negócio, entendemos a essência da empresa e construímos soluções estratégicas que geram crescimento real.
          </p>

          <div className={`${styles.authorityCard} reveal-content`}>
            <div className={styles.authIcon}>
              <Target size={35} />
            </div>
            <div className={styles.authText}>
              Nós não entregamos serviços isolados.
              <span>Entregamos direção, posicionamento e resultado.</span>
            </div>
          </div>

          <div className={`${styles.footerActions} reveal-content`}>
            <a href="#servicos" className={styles.discoverBtn}>
              VER SERVIÇOS <MoveRight size={20} />
            </a>
            <div className={styles.callBox}>
              <div className={styles.callIcon}>
                <Phone size={22} />
              </div>
              <div className={styles.callInfo}>
                <span>Fale Conosco</span>
                <strong>+351 9XX XXX XXX</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
