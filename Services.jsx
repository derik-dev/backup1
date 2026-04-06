"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MonitorSmartphone, 
  Smartphone, 
  Share2, 
  BarChart3, 
  Rocket, 
  CalendarDays, 
  MoveRight, 
  X,
  Phone,
  Database,
  PenTool
} from "lucide-react";
import styles from "./Services.module.css";

const services = [
  {
    id: "sites",
    icon: <MonitorSmartphone size={32} />,
    title: "Sites",
    cta: "Quero um site estratégico",
    headline: "Não criamos sites. Construímos máquinas de conversão.",
    description: "Um site não é apenas presença digital. É o seu vendedor 24 horas por dia. Na Imparis, desenvolvemos plataformas que captam a essência do seu negócio, comunicam com clareza e conduzem o cliente à decisão.",
    fullText: `DESENHAMOS O SEU SITE
Temos uma equipe especialista em captar a essência do seu negócio, e entregar ao público de uma forma inteligência e clara.

NÃO É SOBRE CONSTRUIR UM SITE!
É sobre captar a essência da empresa, a ideia por trás de cada produto e qual solução ele oferece para o seu cliente. Fazemos questão de compreender cada detalhe para que possamos traduzir isso em uma entrega fiel, segura e que converta!

Criar um site, até um adolescente cria! Mas construir uma ideia, alicerçar um propósito, ativar no cliente o desejo, conduzi-lo a querer saber mais, a comprar e a passar a mensagem a diante só uma empresa que reúne mentes especialistas em programação neurolinguística, designer criativo, programação avançada, gestão de empresas e vendas.

A imparis reúne essas mentes pensando justamente na construção de sites que se tornam autênticas máquinas de venda.

Diferencial:
• Sem templates prontos
• Processo estratégico
• Integração com marketing e vendas
• Foco em conversão`
  },
  {
    id: "app",
    icon: <Smartphone size={32} />,
    title: "Apps",
    cta: "Quero desenvolver uma app",
    headline: "Coloque o seu negócio na palma da mão do seu cliente",
    description: "Hoje, a atenção está no telemóvel. E as empresas que dominam esse espaço dominam o mercado.",
    fullText: `O SEU NEGÓCIO NA PALMA DA MÃO E A UM CLICK DE CRIAR CONEXÃO ENTRE O SEU NEGÓCIO E O CLIENTE

Criamos aplicativos para modernizar o seu negócio e aproximar os seus clientes. 

OBSERVE!
Cada dez pessoas que temos ao nosso redor, oito, se não dez estão no celular, então ter um aplicativo é colocar sua empresa na palma da mão daquele futuro cliente. Temos uma equipe especializada na construção da sua app, tanto para IOS, quanto para ANDROID com preços competitivos, designer avançados e com uma construção criativa e intuitiva.`
  },
  {
    id: "crm",
    icon: <Database size={32} />,
    title: "CRM",
    cta: "Quero uma solução de CRM",
    headline: "Gestão inteligente de clientes e vendas",
    description: "Organize seus processos comerciais, automatize funis e tenha controle total do relacionamento com seus clientes e parceiros.",
    fullText: `Sistemas de CRM personalizados e integrados.
Fale com nossos especialistas para construirmos ou implementarmos a solução ideal para gerenciar seus contatos, contratos e vendas.`
  },
  {
    id: "design",
    icon: <PenTool size={32} />,
    title: "Design Gráfico",
    cta: "Quero elevar meu design",
    headline: "Identidade visual forte e estética premium",
    description: "Logomarcas, materiais corporativos e digitais que refletem a essência e o posicionamento da sua empresa no mercado.",
    fullText: `O design não é apenas o que se vê, mas o que se sente.
Criamos peças visuais que comunicam credibilidade, profissionalismo e os valores da sua marca.`
  },
  {
    id: "social",
    icon: <Share2 size={32} />,
    title: "Gestão de Redes Sociais",
    cta: "Quero crescer nas redes",
    headline: "Não é sobre publicar. É sobre posicionar.",
    description: "Mais de 5 bilhões de pessoas estão nas redes sociais. Mas poucas marcas sabem realmente como se destacar. Criamos estratégias que constroem autoridade e geram conexão.",
    fullText: `Cerca de 5,6 bilhões de pessoas no mundo usam as redes sociais, isso significa cerca de 66% da população! O Social Commerce movimentou em 2025 entre 821 bilhões e 1,2 trilhão de dólares.

Agora nós da Imparis, compreendemos que ter uma conta em uma rede social não é apenas sobre postar uma imagem ou vídeo, é sobre construir uma estratégia para entregar a ideia, vender dia a dia o conceito, fortalecer a marca.

Diferencial:
• Estratégia
• Conteúdo com intenção
• Crescimento estruturado`
  },
  {
    id: "trafego",
    icon: <BarChart3 size={32} />,
    title: "Tráfego Pago",
    cta: "Quero atrair mais clientes",
    headline: "Apareça para as pessoas certas, na hora certa.",
    description: "Não basta estar online, é preciso ser encontrado. Criamos campanhas estratégicas que posicionam sua empresa em frente do cliente ideal.",
    fullText: `Já se perguntou porque algumas empresas estão sempre em primeiro lugar nas pesquisas? 

• Facebook Ads & Instagram Ads: Direcionamento com base em demografia, interesses e comportamentos.
• Twitter & LinkedIn Ads: Segmentação por profissionais, setores de cargos B2B.
• YouTube Ads: Audiência global baseada em consumo de vídeo.
• Pinterest Ads: Posicionamento visual de produtos.

Diferencial:
• Segmentação avançada
• Otimização contínua
• Foco em ROI (Retorno sobre o Investimento)`
  },
  {
    id: "lancamentos",
    icon: <Rocket size={32} />,
    title: "Lançamento de Produtos",
    cta: "Quero lançar meu produto",
    headline: "Transforme conhecimento em negócio.",
    description: "Se você tem conhecimento, nós sabemos como transformar isso num produto, posicionamento e lucro. Idealizamos e criamos toda a estrutura de lançamento.",
    fullText: `TEM UM PRODUTO PARA LANÇAR NO DIGITAL?
Muitas pessoas, possuem uma habilidade que poderia estar ensinando, ajudando outras pessoas e ganhando dinheiro, mas não sabem como pegar essa ideia e transformar em algo que chegue a milhares de pessoas.

Nós sabemos!
Construímos toda a estratégia seja para lançar um ebook, um curso online, uma masterclasses, construir uma mentoria e até construir um lançamento passo a passo. Você só precisa ter a habilidade que nossa equipe cuida do restante.

Inclui:
• Estratégia e Estrutura
• Comunicação e Execução`
  },
  {
    id: "eventos",
    icon: <CalendarDays size={32} />,
    title: "Organização de Eventos",
    cta: "Quero realizar um evento",
    headline: "Eventos que conectam, posicionam e geram negócios",
    description: "A Imparis é especialista em organizar eventos corporativos, palestras, cursos, seminários, formações e lançamentos de produtos.",
    fullText: `Um evento bem estruturado não é custo. É uma ferramenta estratégica de crescimento.

• Planejameto Estratégico de eventos: Definição de objetivos, ROI, jornada do participante.
• Eventos Corporativos: Conferências, congressos, eventos internos.
• Lançamento de produtos e marcas: Experiências imersivas e estratégia pré/pós-lançamento.
• Produção Completa (Full Service): Cenografia, audiovisual, luz e logística completa.
• Gestão de Network e Experiências: Curadoria VIP e dinâmicas de conexão.
• Eventos Digitais e Híbridos: Webinars e ambientes conectados.

Diferencial forte:
• Estratégia antes da execução
• Experiência do participante
• Foco em resultado e networking`
  }
];

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <>
      <section className={styles.servicesSection} id="servicos">
        <div className={styles.container}>
          <div className={styles.header}>
            <h2 className={styles.title}>Soluções completas para negócios que querem crescer</h2>
            <p className={styles.description}>
              Desde a criação à escala, oferecemos um ecossistema completo para impulsionar empresas quer seja no digital ou presencial.
            </p>
          </div>

          <motion.div 
            className={styles.grid}
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
          >
            {services.map((service) => (
              <motion.div 
                key={service.id} 
                className={styles.card}
                variants={itemVariants}
              >
                <div className={styles.cardContent}>
                  <div className={styles.iconWrapper}>
                    {service.icon}
                  </div>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardText}>{service.description}</p>
                </div>
                <div className={styles.cardFooter}>
                  <button 
                    className={styles.knowMore} 
                    onClick={() => setSelectedService(service)}
                  >
                    Ver detalhes <MoveRight size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedService && (
          <motion.div 
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
          >
            <motion.div 
              className={styles.modalContent}
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className={styles.closeButton}
                onClick={() => setSelectedService(null)}
              >
                <X size={28} />
              </button>
              
              <h2 className={styles.modalTitle}>{selectedService.headline}</h2>
              <div className={styles.modalText}>
                {selectedService.fullText.split('\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              
              <div className={styles.modalFooter}>
                <a href="#contato" className={styles.contactBtn} onClick={() => setSelectedService(null)}>
                  {selectedService.cta} <Phone size={18} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
