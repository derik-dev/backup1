"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import styles from "./Differentials.module.css";

const differentials = [
  "Pensamento estratégico, não operacional",
  "Equipa multidisciplinar",
  "Foco em crescimento real",
  "Integração entre digital e presencial",
  "Visão internacional"
];

const processSteps = [
  "Diagnóstico do negócio",
  "Definição de estratégia",
  "Desenvolvimento das soluções",
  "Implementação",
  "Otimização contínua"
];

export default function Differentials() {
  return (
    <section className={styles.diffSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <motion.h2 
            className={styles.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Por que escolher a Imparis?
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 glass-premium rounded-[3rem] p-12 flex flex-col justify-between h-[400px] border-accent/20">
            <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center text-accent">
              <CheckCircle2 size={32} />
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-4 tracking-tighter uppercase">PENSAMENTO ESTRATÉGICO, <span className="text-accent italic font-normal">NÃO OPERACIONAL.</span></h3>
              <p className="text-muted text-lg max-w-xl">Não somos apenas executores. Somos parceiros de negócio que pensam no seu crescimento a longo prazo.</p>
            </div>
          </div>
          
          <div className="glass-premium rounded-[3rem] p-12 flex flex-col justify-between h-[400px] border-accent/20">
            <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center text-accent">
              <span className="text-2xl font-black">ROI+</span>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-4 uppercase">ESCALA <span className="text-accent underline decoration-white/20">VERTICAL.</span></h3>
              <p className="text-muted text-lg">Métricas de elite: faturamento e lucro líquido em foco.</p>
            </div>
          </div>

          <div className="glass-premium rounded-[3rem] p-12 flex flex-col justify-between h-[300px] border-white/5">
            <h3 className="text-2xl font-bold uppercase">EQUIPA <br/><span className="text-accent underline decoration-accent-apex">MULTI-PAÍS.</span></h3>
            <div className="flex gap-4">
               <span className="text-3xl">🇵🇹</span>
               <span className="text-3xl">🇨🇭</span>
               <span className="text-3xl">🇧🇷</span>
            </div>
          </div>

          <div className="md:col-span-2 glass-premium rounded-[3rem] p-12 flex items-center justify-between h-[300px] overflow-hidden group border-white/5 relative">
            <div className="max-w-md relative z-10">
               <span className="text-[10px] font-bold text-accent uppercase tracking-[0.4em] block mb-4">Focus High Performance</span>
              <h3 className="text-3xl font-bold mb-2 uppercase">FOCO EM CRESCIMENTO REAL.</h3>
              <p className="text-muted text-lg">Métricas que importam: leads qualificados, ROI e escala previsível.</p>
            </div>
            <div className="absolute right-[-20px] bottom-[-20px] text-[180px] font-black text-accent/[0.03] select-none uppercase pointer-events-none -rotate-12 group-hover:rotate-0 transition-transform duration-1000">APEX</div>
          </div>
        </div>
      </div>
    </section>
  );
}
