"use client";

const navLinks = [
  { label: "Nossa Agência", href: "#nossa-agencia" },
  { label: "Serviços", href: "#servicos" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Eventos", href: "#eventos" },
  { label: "Blog", href: "#blog" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-dark/35 backdrop-blur-xl border-b border-white/5 py-4">
      <div className="container mx-auto px-6 md:px-10 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-4">
          <img src="/images/brand/logo-imparis-v4.png" alt="Imparis Logo" className="h-10 md:h-12 w-auto object-contain" />
        </a>
        
        <div className="hidden lg:flex gap-10 text-[13px] font-medium uppercase tracking-[0.1em]">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="hover:text-accent transition-colors text-white/50 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a href="#contato" className="group relative flex items-center gap-3 bg-white/5 border border-white/10 text-white px-7 py-3 text-[12px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all rounded-full overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.22)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--brand-red)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--brand-red)]"></span>
          </span>
          <span className="relative z-10 transition-colors group-hover:text-accent">Falar com especialista</span>
        </a>
      </div>
    </nav>
  );
}
