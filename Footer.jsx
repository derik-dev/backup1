"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import styles from "./Footer.module.css";

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.61l.39-4H14V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function Footer() {
  const [year, setYear] = useState(2025);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className={styles.footerSection} id="contato">
      <div className={styles.container}>
        <motion.div 
          className={styles.ctaBox}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className={styles.ctaTitle}>O próximo nível do seu negócio começa com uma decisão</h2>
          <p className={styles.ctaText}>
            Se quer crescer com estratégia, organização e inteligência, fale com a nossa equipa.
          </p>
          <a href="mailto:contacto@imparis.com" className={styles.mainCtaBtn}>
            Agendar conversa <ArrowUpRight size={20} />
          </a>
        </motion.div>

        <div className={styles.footerGrid}>
          <div className={styles.companyInfo}>
            <h4>IMPARIS SOLUTIONS, LDA</h4>
            <p>NIF: 519147995</p>
            <p>Rua São Tiago 376<br/>2415-543 | Marrazes, Leiria</p>
            <p>Email: contacto@imparis.com</p>
          </div>

          <div className={styles.footerLinks}>
            <div className={styles.linkColumn}>
              <h5>Navegação</h5>
              <ul>
                <li><a href="#agencia">Nossa Agência</a></li>
                <li><a href="#servicos">Serviços</a></li>
                <li><a href="#portfolio">Portfólio</a></li>
                <li><a href="#eventos">Eventos</a></li>
                <li><a href="#blog">Blog</a></li>
              </ul>
            </div>
            <div className={styles.linkColumn}>
              <h5>Serviços Fixos</h5>
              <ul>
                <li><a href="#servicos">Criação de Sites</a></li>
                <li><a href="#servicos">Aplicações (Apps)</a></li>
                <li><a href="#servicos">Gestão de Redes Sociais</a></li>
                <li><a href="#servicos">Organização de Eventos</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <div>&copy; {year} Imparis Solutions. Todos os direitos reservados.</div>
          <div className={styles.socialIcons}>
            <a href="#" aria-label="Instagram"><InstagramIcon /></a>
            <a href="#" aria-label="Facebook"><FacebookIcon /></a>
            <a href="#" aria-label="Linkedin"><LinkedinIcon /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}