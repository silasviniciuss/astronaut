import React from 'react';
import { ArrowRight, Target, Compass, Rocket, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AGENCY_LOGO_PNG } from '../data/initialData';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';

interface AboutPageProps {
  onNavigate: (page: string, param?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { settings, getWhatsAppUrl } = useApp();

  const pillars = [
    {
      icon: Target,
      title: 'Estratégia & Planejamento',
      desc: 'Nada é feito por acaso. Cada publicação, campanha ou enquadramento de vídeo parte de um diagnóstico profundo do negócio e dos concorrentes.',
    },
    {
      icon: Rocket,
      title: 'Criatividade & Direção de Arte',
      desc: 'Design e estética cinematográfica que diferenciam a marca instantaneamente no feed e constroem valor perceptível aos olhos do consumidor.',
    },
    {
      icon: Compass,
      title: 'Performance & Resultados',
      desc: 'Tráfego pago qualificado, otimização constante de funis e métricas reais de conversão para transformar atenção em receita.',
    },
    {
      icon: ShieldCheck,
      title: 'Excelência Operacional',
      desc: 'Capacidade técnica comprovada em mais de 500 grandes eventos e campanhas corporativas com pontualidade e rigor logístico.',
    },
  ];

  return (
    <div className="w-full">
      {/* Compact Framed Header + Manifesto (fits cleanly in viewport without excess blank space) */}
      <section className="pt-8 pb-12 lg:pt-10 lg:pb-14 border-b border-white/10 bg-cosmic-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-white/10">
            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#00F5D4]">
                Institucional
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                Quem somos.
              </h1>
            </div>
            <p className="text-base sm:text-lg text-slate-300 font-light">
              {settings.slogan}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Official Agency Logomarca Showcase + Verified Metrics */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative rounded-3xl cosmic-glass border border-white/15 p-10 sm:p-12 flex flex-col items-center justify-center overflow-hidden min-h-[250px] lg:min-h-[280px]">
                <div
                  aria-hidden="true"
                  className="absolute -top-12 -right-12 w-52 h-52 rounded-full bg-[#5425A8]/30 blur-3xl pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-12 -left-12 w-52 h-52 rounded-full bg-[#00F5D4]/15 blur-3xl pointer-events-none"
                />

                <img
                  src={AGENCY_LOGO_PNG}
                  alt="Logomarca Astronaut Comunicação"
                  className="relative z-10 w-full max-w-[300px] h-auto object-contain drop-shadow-[0_10px_28px_rgba(0,245,212,0.14)]"
                />
                <p className="relative z-10 mt-6 text-xs font-medium text-slate-400 tracking-wide text-center">
                  {settings.address} · Atendimento Nacional
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl cosmic-glass border border-white/10 text-center">
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#00F5D4] tabular-nums">
                    <AnimatedCounter target={settings.stats.companiesServed} start={1} prefix="+" />
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5 font-medium">Empresas</p>
                </div>

                <div className="p-4 rounded-2xl cosmic-glass border border-white/10 text-center">
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                    <AnimatedCounter target={settings.stats.eventsProduced} start={1} prefix="+" />
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5 font-medium">Eventos</p>
                </div>

                <div className="p-4 rounded-2xl cosmic-glass border border-white/10 text-center">
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#FF008C] tabular-nums">
                    <AnimatedCounter target={settings.stats.yearsExperience} start={1} suffix=" Anos" />
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5 font-medium">No mercado</p>
                </div>
              </div>
            </div>

            {/* Right Column: Official Copy from Presentation */}
            <div className="lg:col-span-7 space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
              <p className="text-white text-lg sm:text-xl font-semibold leading-snug">
                “A Astronaut Comunicação é uma agência especializada em marketing digital, gestão de redes sociais, produção de conteúdo, fotografia, audiovisual e tráfego pago. Nosso propósito é ajudar empresas a fortalecerem suas marcas, se conectarem com o público certo e conquistarem resultados por meio de estratégias personalizadas.”
              </p>

              <p>
                Acreditamos que cada negócio tem uma história, um diferencial e um potencial único. Por isso, desenvolvemos estratégias que vão além de publicar nas redes sociais: unimos planejamento, criatividade e inteligência de mercado para construir uma presença digital consistente, fortalecer o posicionamento das marcas e ampliar suas oportunidades de crescimento.
              </p>

              <p>
                Nossa atuação integra estratégia, criação e performance, com soluções pensadas para as necessidades e os objetivos de cada cliente.
              </p>

              <div className="p-4 rounded-2xl bg-[#090D25]/90 border border-white/15">
                <p className="font-display text-base sm:text-lg font-bold text-white">
                  Na Astronaut, criatividade e estratégia caminham juntas para levar marcas mais longe.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppUrl('Olá, equipe Astronaut! Gostaria de iniciar uma conversa estratégica sobre a minha marca.')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-[#050611] bg-[#00F5D4] hover:bg-[#00e0c2] rounded-xl transition-all cursor-pointer shadow-lg shadow-[#00F5D4]/15"
                >
                  <span>Iniciar conversa estratégica</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  onClick={() => onNavigate('portfolio')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all cursor-pointer"
                >
                  <span>Ver portfólio</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-12 lg:py-16 border-b border-white/10 bg-[#090D25]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00F5D4]">
              Nossos Pilares
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1.5">
              Como construímos o próximo nível para sua marca
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl cosmic-glass border border-white/10 space-y-3 hover:border-[#00F5D4]/40 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#00F5D4]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
