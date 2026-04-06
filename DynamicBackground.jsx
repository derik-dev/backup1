"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function DynamicBackground() {
  const bgRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const bg = bgRef.current;
    const aura1 = bg.querySelector(".aura-1");
    const aura2 = bg.querySelector(".aura-2");

    // Timeline para cada seção
    const sections = [
      { id: "#hero", color1: "rgba(10, 102, 194, 0.2)", color2: "rgba(0, 229, 255, 0.15)" },
      { id: "#agencia", color1: "rgba(79, 70, 229, 0.15)", color2: "rgba(10, 102, 194, 0.1)" },
      { id: "#servicos", color1: "rgba(6, 239, 240, 0.12)", color2: "rgba(79, 70, 229, 0.08)" },
      { id: "#contato", color1: "rgba(10, 102, 194, 0.2)", color2: "rgba(0, 0, 0, 0)" }
    ];

    sections.forEach((section) => {
      ScrollTrigger.create({
        trigger: section.id,
        start: "top center",
        end: "bottom center",
        onEnter: () => {
          gsap.to(aura1, { background: `radial-gradient(circle, ${section.color1} 0%, transparent 70%)`, duration: 1.5 });
          gsap.to(aura2, { background: `radial-gradient(circle, ${section.color2} 0%, transparent 70%)`, duration: 1.5 });
        },
        onEnterBack: () => {
          gsap.to(aura1, { background: `radial-gradient(circle, ${section.color1} 0%, transparent 70%)`, duration: 1.5 });
          gsap.to(aura2, { background: `radial-gradient(circle, ${section.color2} 0%, transparent 70%)`, duration: 1.5 });
        }
      });
    });

    // Movimento flutuante contínuo
    gsap.to(".aura", {
      x: "random(-100, 100)",
      y: "random(-100, 100)",
      duration: 10,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 2
    });

  }, []);

  return (
    <div 
      ref={bgRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        background: "#030303",
        pointerEvents: "none",
        overflow: "hidden"
      }}
    >
      <div className="aura aura-1" style={{
        position: "absolute",
        top: "-10%",
        left: "-10%",
        width: "80vw",
        height: "80vw",
        filter: "blur(120px)",
        borderRadius: "50%"
      }}></div>
      <div className="aura aura-2" style={{
        position: "absolute",
        bottom: "-10%",
        right: "-10%",
        width: "70vw",
        height: "70vw",
        filter: "blur(120px)",
        borderRadius: "50%"
      }}></div>
    </div>
  );
}
