"use client";

import { motion } from "framer-motion";

export default function BackgroundAura() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none bg-mesh-dark">
      {/* Camada de Granulação Cinematic */}
      <div className="absolute inset-0 opacity-[0.05] mix-blend-overlay" 
           style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/stardust.png')` }} />
      
      {/* Glória Azul (Confiança e Estrutura) - Pulsante */}
      <motion.div 
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] bg-[var(--accent-primary)]/20 blur-[150px] rounded-full mix-blend-screen animate-soft-pulse"
      />

      {/* Contraponto vermelho para pontos de tensão visual */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.08, 0.18, 0.08],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[10%] right-[-10%] w-[45%] h-[45%] bg-[var(--accent-apex)] blur-[160px] rounded-full mix-blend-screen"
      />

      {/* Glória Branca (Minimalismo e Foco) - Pulsante */}
      <motion.div 
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-[-10%] right-[-5%] w-[60%] h-[60%] bg-white/10 blur-[180px] rounded-full mix-blend-overlay animate-soft-pulse"
      />

      {/* Flare de Centro (Interação de Cores) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,rgba(5,5,5,0.8)_80%)]" />
    </div>
  );
}
