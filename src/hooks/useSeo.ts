import { useEffect } from 'react';
import { Project } from '../types';

interface SeoConfig {
  title: string;
  description: string;
  path: string;
  image?: string;
  robots?: string;
  type?: string;
}

const DEFAULT_IMAGE = '/og-share-card.png';

const PAGE_SEO: Record<string, SeoConfig> = {
  home: {
    title: 'Astronaut Comunicação | Agência de Marketing Digital, Audiovisual e Eventos em Brasília',
    description:
      'Sua marca em outro nível. Agência de marketing digital em Brasília, DF especializada em gestão de redes sociais, produção de conteúdo, fotografia, audiovisual, tráfego pago e produção de eventos.',
    path: '/',
  },
  sobre: {
    title: 'Quem Somos | Astronaut Comunicação — Agência em Brasília, DF',
    description:
      'Conheça a Astronaut Comunicação: mais de 10 anos de mercado, 300+ empresas atendidas e 500+ eventos realizados com estratégia, criatividade e produção audiovisual.',
    path: '/#sobre',
  },
  servicos: {
    title: 'Serviços de Marketing Digital, Audiovisual e Eventos | Astronaut Comunicação',
    description:
      'Gestão de redes sociais, produção de conteúdo, fotografia, audiovisual, tráfego pago, branding e produção completa de eventos para colocar sua marca em outro nível.',
    path: '/#servicos',
  },
  portfolio: {
    title: 'Portfólio de Projetos | Astronaut Comunicação',
    description:
      'Explore nosso portfólio visual de campanhas digitais, audiovisual, fotografia, branding, tráfego pago e eventos produzidos pela Astronaut Comunicação.',
    path: '/#portfolio',
  },
  eventos: {
    title: 'Eventos, Festivais e Produções de Palco | Astronaut Comunicação',
    description:
      'Mais de 500 eventos realizados: festivais, shows e convenções corporativas com galeria de fotos, aftermovies em vídeo, cenografia e produção executiva completa.',
    path: '/#eventos',
  },
  cases: {
    title: 'Cases de Sucesso e Resultados | Astronaut Comunicação',
    description:
      'Resultados reais em crescimento digital, posicionamento de marca, tráfego pago e grandes eventos entregues pela Astronaut Comunicação.',
    path: '/#cases',
  },
  planos: {
    title: 'Planos de Marketing Digital | Astronaut Comunicação',
    description:
      'Conheça os planos comerciais da Astronaut Comunicação para gestão de redes sociais, produção de conteúdo, fotografia, vídeos e tráfego pago sob medida.',
    path: '/#planos',
  },
  contato: {
    title: 'Contato e Orçamento | Astronaut Comunicação Brasília',
    description:
      'Solicite um orçamento personalizado com a Astronaut Comunicação em Brasília, DF. Atendimento via WhatsApp (61) 98174-1446 ou e-mail agenciaastronaut@gmail.com.',
    path: '/#contato',
  },
  privacidade: {
    title: 'Política de Privacidade | Astronaut Comunicação',
    description:
      'Política de Privacidade e proteção de dados da Astronaut Comunicação conforme a LGPD.',
    path: '/#privacidade',
  },
  admin: {
    title: 'Painel Administrativo | Astronaut Comunicação',
    description: 'Área restrita para gestão de conteúdo da Astronaut Comunicação.',
    path: '/#admin',
    robots: 'noindex, nofollow',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function upsertCanonical(href: string) {
  let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useSeo(currentPage: string, pageParam: string | undefined, projects: Project[]) {
  useEffect(() => {
    const origin = window.location.origin;
    let config: SeoConfig = PAGE_SEO[currentPage] || PAGE_SEO.home;

    if (currentPage === 'projeto' && pageParam) {
      const found = projects.find((p) => p.slug === pageParam);
      if (found) {
        config = {
          title: `${found.title} — ${found.client} | Portfólio Astronaut Comunicação`,
          description: found.description,
          path: `/#projeto/${found.slug}`,
          image: found.coverImage || DEFAULT_IMAGE,
          type: 'article',
        };
      }
    }

    const canonicalUrl = `${origin}${config.path}`;
    const resolvedImage = config.image
      ? config.image.startsWith('http')
        ? config.image
        : `${origin}${config.image.startsWith('/') ? '' : '/'}${config.image}`
      : `${origin}${DEFAULT_IMAGE}`;
    const robots =
      config.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    document.title = config.title;
    upsertMeta('name', 'title', config.title);
    upsertMeta('name', 'description', config.description);
    upsertMeta('name', 'robots', robots);
    upsertMeta('name', 'googlebot', robots);

    upsertMeta('property', 'og:type', config.type || 'website');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', config.title);
    upsertMeta('property', 'og:description', config.description);
    upsertMeta('property', 'og:image', resolvedImage);

    upsertMeta('name', 'twitter:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', config.title);
    upsertMeta('name', 'twitter:description', config.description);
    upsertMeta('name', 'twitter:image', resolvedImage);

    upsertCanonical(canonicalUrl);
  }, [currentPage, pageParam, projects]);
}
