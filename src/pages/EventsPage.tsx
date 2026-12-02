import React, { useState, useMemo } from 'react';
import { Calendar, MapPin, ArrowUpRight, Music, Clock, Pause, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { EventMediaCarousel } from '../components/events/EventMediaCarousel';
import { EventVideoModal } from '../components/ui/EventVideoModal';
import { ParsedVideo } from '../utils/video';

interface EventsPageProps {
  onNavigate: (page: string, param?: string) => void;
}

type SlideSpeedOption = {
  label: string;
  value: number | null | 'default';
};

const SLIDE_SPEED_OPTIONS: SlideSpeedOption[] = [
  { label: 'Auto', value: 'default' },
  { label: '2s', value: 2 },
  { label: '3s', value: 3 },
  { label: '5s', value: 5 },
  { label: '8s', value: 8 },
  { label: '12s', value: 12 },
  { label: 'Pausar', value: null },
];

export const EventsPage: React.FC<EventsPageProps> = ({ onNavigate }) => {
  const { events, openLightbox, settings } = useApp();
  const [selectedYear, setSelectedYear] = useState<string>('Todos');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [slideSpeed, setSlideSpeed] = useState<number | null | 'default'>('default');
  const [activeVideo, setActiveVideo] = useState<{
    video: ParsedVideo;
    eventTitle: string;
  } | null>(null);

  const years = useMemo(() => {
    const list = Array.from(new Set(events.map((e) => e.year))).sort().reverse();
    return ['Todos', ...list];
  }, [events]);

  const categories = ['Todos', 'Festival', 'Show', 'Corporativo'];

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      if (!e.published) return false;
      const matchYear = selectedYear === 'Todos' || e.year === selectedYear;
      const matchCat = selectedCategory === 'Todos' || e.category === selectedCategory;
      return matchYear && matchCat;
    });
  }, [events, selectedYear, selectedCategory]);

  return (
    <div className="w-full">
      {/* Header */}
      <section className="pt-16 pb-16 border-b border-white/10 bg-cosmic-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF008C]">
              Experiências Ao Vivo
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
              Eventos & Produções de Palco.
            </h1>
            <p className="text-lg text-slate-300 font-normal leading-relaxed">
              Mais de{' '}
              <AnimatedCounter
                target={settings.stats.eventsProduced}
                start={1}
                className="text-white font-semibold"
              />{' '}
              eventos realizados com excelência cenográfica, logística integrada e cobertura cinematográfica em fotos e vídeos.
            </p>
          </div>

          {/* Filters & Slideshow Speed Control Bar */}
          <div className="mt-10 flex flex-col gap-4 pt-5 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* Category tabs */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                <span className="text-xs text-slate-400 font-semibold mr-1">Tipo:</span>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#FF008C] text-white shadow-md shadow-[#FF008C]/20'
                        : 'bg-white/5 text-slate-300 hover:text-white border border-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Year selector */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-slate-400 font-semibold mr-1">Ano:</span>
                {years.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setSelectedYear(yr)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      selectedYear === yr
                        ? 'bg-[#00F5D4] text-[#050611] font-bold'
                        : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>

            {/* Slideshow Tempo por Imagem selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/5">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Clock className="w-3.5 h-3.5 text-[#00F5D4]" />
                <span className="font-semibold">Tempo do slide por foto:</span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {SLIDE_SPEED_OPTIONS.map((opt) => {
                  const isSelected = slideSpeed === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setSlideSpeed(opt.value)}
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? opt.value === null
                            ? 'bg-amber-400 text-[#050611] font-bold'
                            : 'bg-[#00F5D4] text-[#050611] font-bold shadow-sm shadow-[#00F5D4]/25'
                          : 'bg-white/5 text-slate-300 hover:text-white border border-white/10'
                      }`}
                    >
                      {opt.value === null ? (
                        <Pause className="w-3 h-3" />
                      ) : opt.value === 'default' ? (
                        <Play className="w-3 h-3" />
                      ) : null}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events List */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {filteredEvents.length === 0 ? (
            <div className="p-12 rounded-3xl cosmic-glass border border-white/10 text-center space-y-3">
              <p className="text-lg font-bold text-white">Nenhum evento encontrado para este filtro.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Todos');
                  setSelectedYear('Todos');
                }}
                className="text-xs font-bold text-[#00F5D4] hover:underline cursor-pointer"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            filteredEvents.map((evt) => (
              <article
                key={evt.id}
                className="rounded-3xl overflow-hidden cosmic-glass border border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 items-start hover:border-[#FF008C]/40 transition-all duration-300"
              >
                {/* Event Photo Slideshow & Video Thumbnails */}
                <div className="lg:col-span-5">
                  <EventMediaCarousel
                    event={evt}
                    globalSlideSeconds={slideSpeed}
                    isVideoModalOpen={Boolean(activeVideo)}
                    onOpenLightbox={openLightbox}
                    onPlayVideo={(video, eventTitle) =>
                      setActiveVideo({ video, eventTitle })
                    }
                  />
                </div>

                {/* Event Content Details */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-400">
                      <span className="flex items-center gap-1 text-[#00F5D4]">
                        <MapPin className="w-3.5 h-3.5" />
                        {evt.city}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1 text-slate-300">
                        <Calendar className="w-3.5 h-3.5" />
                        {evt.year}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#FF008C]">{evt.category}</span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {evt.title}
                    </h2>
                  </div>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {evt.description}
                  </p>

                  {/* Attractions if applicable */}
                  {evt.attractions && evt.attractions.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1.5">
                        <Music className="w-3.5 h-3.5 text-[#FF008C]" />
                        Atrações & Artistas:
                      </p>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {evt.attractions.join(' · ')}
                      </p>
                    </div>
                  )}

                  {/* Services Rendered */}
                  {evt.servicesRendered && evt.servicesRendered.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs uppercase font-bold tracking-wider text-[#00F5D4]">
                        Serviços Executados pela Astronaut:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                        {evt.servicesRendered.map((s, i) => (
                          <div key={i} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4] shrink-0" />
                            <span>{s}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('contato')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#050611] bg-[#00F5D4] hover:bg-[#00e0c2] rounded-xl transition-all cursor-pointer"
                    >
                      <span>Orçar produção para meu evento</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      {/* Autoplay Event Video Modal */}
      <EventVideoModal
        video={activeVideo?.video ?? null}
        eventTitle={activeVideo?.eventTitle}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
};
