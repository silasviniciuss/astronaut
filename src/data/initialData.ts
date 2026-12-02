import { Project, EventItem, ServiceItem, PlanItem, LeadItem, AgencySettings } from '../types';

export const HERO_ASTRONAUT_IMG = '/src/assets/images/astronaut_hero_cinematic_1793921536010.jpg';
export const HERO_ASTRONAUT_PNG = '/assets/astronaut_floating.png';
export const AGENCY_LOGO_PNG = '/assets/aistudio/Logo2_13024331.png';
export const FESTIVAL_STAGE_IMG = '/src/assets/images/portfolio_festival_stage_1793921534812.jpg';
export const BRAND_CAMPAIGN_IMG = '/src/assets/images/portfolio_brand_campaign_1793921536385.jpg';
export const AUDIOVISUAL_IMG = '/src/assets/images/portfolio_audiovisual_production_1793921538576.jpg';
export const SOCIAL_CONTENT_IMG = '/src/assets/images/portfolio_social_content_1793921537070.jpg';

export const INSTAGRAM_URL = 'https://www.instagram.com/astronautcomunicacao/';

export const formatWhatsAppDisplay = (raw: string): string => {
  const digits = raw.replace(/\D/g, '');
  const local = digits.startsWith('55') && digits.length >= 12 ? digits.slice(2) : digits;
  if (local.length === 11) {
    return `${local.slice(0, 2)} ${local.slice(2, 7)}-${local.slice(7)}`;
  }
  if (local.length === 10) {
    return `${local.slice(0, 2)} ${local.slice(2, 6)}-${local.slice(6)}`;
  }
  return raw;
};

export const initialSettings: AgencySettings = {
  brandName: 'Astronaut Comunicação',
  slogan: 'Sua marca em outro nível.',
  institutionalText: 'A Astronaut Comunicação é uma agência especializada em marketing digital, gestão de redes sociais, produção de conteúdo, fotografia, audiovisual e tráfego pago. Nosso propósito é ajudar empresas a fortalecerem suas marcas, se conectarem com o público certo e conquistarem resultados por meio de estratégias personalizadas.',
  whatsapp: '5561981741446',
  email: 'agenciaastronaut@gmail.com',
  instagram: '@astronautcomunicacao',
  address: 'Brasília, DF',
  stats: {
    companiesServed: 300,
    eventsProduced: 500,
    yearsExperience: 10,
  },
};

export const initialServices: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Gestão de Redes Sociais',
    slug: 'gestao-de-redes-sociais',
    description: 'Planejamento estratégico, calendário editorial, criação de conteúdo e gestão de redes sociais para fortalecer a presença digital das marcas.',
    coverImage: SOCIAL_CONTENT_IMG,
    subModules: [
      'Diagnóstico e posicionamento de marca',
      'Calendário editorial multicanal',
      'Copywriting e engajamento com a comunidade',
      'Análise mensal de métricas e evolução de audiência'
    ],
    deliverables: ['Planejamento mensal', 'Cronograma de publicações', 'Relatórios analíticos', 'Suporte comercial'],
    order: 1,
    published: true,
  },
  {
    id: 'srv-2',
    title: 'Produção de Conteúdo',
    slug: 'producao-de-conteudo',
    description: 'Criação de artes, vídeos, Reels e materiais alinhados à identidade visual e aos objetivos de comunicação de cada empresa.',
    coverImage: BRAND_CAMPAIGN_IMG,
    subModules: [
      'Design gráfico para feed, stories e carrosséis',
      'Roteirização e captação de Reels e Shorts',
      'Materiais promocionais e institucionais',
      'Direção de arte personalizada'
    ],
    deliverables: ['Identidade visual de feed', 'Roteiros de vídeo', 'Edições dinâmicas', 'Templates exclusivos'],
    order: 2,
    published: true,
  },
  {
    id: 'srv-3',
    title: 'Fotografia e Audiovisual',
    slug: 'fotografia-e-audiovisual',
    description: 'Produção de imagens e vídeos profissionais que valorizam produtos, serviços, experiências e posicionamento de marca.',
    coverImage: AUDIOVISUAL_IMG,
    subModules: [
      'Filmagens comerciais e institucionais em alta definição',
      'Cobertura fotográfica corporativa e de eventos',
      'Produção e edição de vídeo com equipamentos de cinema',
      'Color grading, motion design e finalização profissional'
    ],
    deliverables: ['Ensaio institucional', 'Aftermovies cinematográficos', 'Banco de imagens exclusivo', 'Reels em 4K'],
    order: 3,
    published: true,
  },
  {
    id: 'srv-4',
    title: 'Tráfego Pago',
    slug: 'trafego-pago',
    description: 'Campanhas estratégicas para ampliar o alcance, atrair potenciais clientes e gerar oportunidades comerciais.',
    coverImage: HERO_ASTRONAUT_IMG,
    subModules: [
      'Gestão de campanhas Meta Ads (Instagram e Facebook)',
      'Campanhas no Google Ads (Pesquisa, Display e YouTube)',
      'Otimização contínua de ROI, CPA e taxas de conversão',
      'Testes A/B de criativos e segmentações hiperlocais'
    ],
    deliverables: ['Configuração de pixels e tags', 'Dashboard de conversão', 'Criativos orientados a clique', 'Remarketing estratégico'],
    order: 4,
    published: true,
  },
  {
    id: 'srv-5',
    title: 'Planejamento de Marketing',
    slug: 'planejamento-de-marketing',
    description: 'Estratégias personalizadas para fortalecer o posicionamento das marcas e impulsionar o crescimento dos negócios.',
    coverImage: BRAND_CAMPAIGN_IMG,
    subModules: [
      'Pesquisa de concorrência e benchmarking',
      'Definição de personas e jornada de compra',
      'Planejamento de lançamentos e campanhas sazonais',
      'Alinhamento com equipes comerciais e de vendas'
    ],
    deliverables: ['Guia de tom de voz', 'Plano de ação semestral', 'Matriz de canais prioritários'],
    order: 5,
    published: true,
  },
  {
    id: 'srv-6',
    title: 'Produção de Eventos',
    slug: 'producao-de-eventos',
    description: 'Solução completa para grandes eventos, festivais e conferências com excelência operacional do conceito à execução.',
    coverImage: FESTIVAL_STAGE_IMG,
    subModules: [
      'Gestão e produção executiva',
      'Coordenação de fornecedores técnicos e artísticos',
      'Controle logístico e operacional de acesso',
      'Design, cenografia e iluminação arquitetural',
      'Planejamento completo de cronograma e alvarás',
      'Produção audiovisual em tempo real e aftermovie'
    ],
    deliverables: ['Planta cenográfica 3D', 'Coordenação técnica de palco', 'Transmissão ao vivo', 'Cobertura completa de fotos e vídeo'],
    order: 6,
    published: true,
  },
];

export const initialPlans: PlanItem[] = [
  {
    id: 'plan-1',
    name: 'Plano Básico',
    price: 600,
    period: 'mensal',
    description: 'Ideal para marcas que buscam manter constância e presença profissional nas redes sociais.',
    features: [
      '8 criativos exclusivos (feed e stories)',
      '4 Reels roteirizados e editados',
      'Gerenciamento e publicação',
      'Relatório mensal de desempenho'
    ],
    highlighted: false,
    hidePrice: false,
    published: true,
    order: 1,
  },
  {
    id: 'plan-2',
    name: 'Plano Médio',
    price: 800,
    period: 'mensal',
    description: 'Equilíbrio ideal entre engajamento orgânico consistente e aceleração comercial com tráfego pago.',
    features: [
      '10 criativos para feed e stories',
      '6 Reels de alto engajamento',
      'Gerenciamento completo',
      'Planejamento e estratégias personalizadas',
      'Gestão estratégica de tráfego pago inclusa',
      'Suporte direto via WhatsApp'
    ],
    highlighted: true,
    hidePrice: false,
    published: true,
    order: 2,
  },
  {
    id: 'plan-3',
    name: 'Plano Avançado',
    price: 800,
    period: 'mensal',
    description: 'Pacote robusto para marcas que exigem presença transmídia com foco em conversão e posicionamento de autoridade.',
    features: [
      '10 criativos para feed e stories',
      '6 Reels com roteirização estratégica',
      'Gerenciamento multicanal',
      'Planejamento editorial e tático',
      'Estratégias de crescimento e branding',
      'Tráfego pago com otimização diária'
    ],
    highlighted: false,
    hidePrice: false,
    published: true,
    order: 3,
  },
];

export const initialProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'Orbit Music Festival 2024',
    slug: 'orbit-music-festival',
    client: 'Orbit Entretenimento',
    category: 'Eventos',
    year: '2024',
    description: 'Cenografia monumental, produção executiva e cobertura audiovisual integral para festival com mais de 35 mil pessoas em 3 dias de evento.',
    objective: 'Transformar a experiência física do público em um espetáculo transmídia imersivo e gerar engajamento instantâneo nas redes.',
    strategy: 'Montagem de palco com estrutura em arco arquitetônico de 42 metros, iluminação laser sincronizada e time de 8 cinegrafistas gerando cortes de Reels em tempo real durante as apresentações.',
    results: [
      'Mais de 35.000 pessoas presentes',
      '1.2 milhão de visualizações orgânicas no aftermovie',
      'Zero interrupções técnicas ou de cronograma'
    ],
    coverImage: FESTIVAL_STAGE_IMG,
    gallery: [
      FESTIVAL_STAGE_IMG,
      AUDIOVISUAL_IMG,
      HERO_ASTRONAUT_IMG
    ],
    videos: ['https://www.youtube.com/embed/dQw4w9WgXcQ'],
    featured: true,
    published: true,
    order: 1,
    servicesIncluded: ['Produção de Eventos', 'Fotografia e Audiovisual', 'Produção de Conteúdo'],
    createdAt: '2024-08-15',
  },
  {
    id: 'proj-2',
    title: 'Campanha Avant-Garde Verão',
    slug: 'campanha-avant-garde',
    client: 'Noi Varie Atelier',
    category: 'Branding e criação',
    year: '2024',
    description: 'Direção de arte, fotografia editorial de moda e campanha comercial de reposicionamento para marca de vestuário contemporâneo.',
    objective: 'Reposicionar a marca para o segmento premium com identidade visual sofisticada e linguagem fotográfica de passarela internacional.',
    strategy: 'Sessão fotográfica de estúdio com iluminação lateral de alto contraste, cartela de cores refinada e lançamento sincronizado nas redes com tráfego focado em público de alto padrão.',
    results: [
      'Crescimento de 180% no ticket médio',
      'Esgotamento da primeira coleção em 72 horas',
      'Cobertura espontânea em portais especializados de moda'
    ],
    coverImage: BRAND_CAMPAIGN_IMG,
    gallery: [
      BRAND_CAMPAIGN_IMG,
      SOCIAL_CONTENT_IMG,
      AUDIOVISUAL_IMG
    ],
    featured: true,
    published: true,
    order: 2,
    servicesIncluded: ['Branding e criação', 'Fotografia e Audiovisual', 'Tráfego pago'],
    createdAt: '2024-05-10',
  },
  {
    id: 'proj-3',
    title: 'Cinematografia Urbana Noturna',
    slug: 'cinematografia-urbana-noturna',
    client: 'Studio Noir Filmes',
    category: 'Produção audiovisual',
    year: '2023',
    description: 'Captação cinematográfica com lentes anamórficas, finalização de cor e sonorização imersiva para websérie e comerciais de TV.',
    objective: 'Entregar estética cinematográfica de padrão streaming para campanha de lançamento automotivo e lifestyle.',
    strategy: 'Filmagem noturna em locações urbanas molhadas com reflexos de néon, drone FPV em alta velocidade e finalização com LUTs personalizadas.',
    results: [
      'Prêmio de Melhor Fotografia em festival regional de vídeo publicitário',
      'Mais de 4 milhões de impressões em campanhas digitais'
    ],
    coverImage: AUDIOVISUAL_IMG,
    gallery: [
      AUDIOVISUAL_IMG,
      FESTIVAL_STAGE_IMG,
      HERO_ASTRONAUT_IMG
    ],
    featured: true,
    published: true,
    order: 3,
    servicesIncluded: ['Produção audiovisual', 'Fotografia e Audiovisual'],
    createdAt: '2023-11-20',
  },
  {
    id: 'proj-4',
    title: 'Ecossistema Social & Conversão',
    slug: 'ecossistema-social-conversao',
    client: 'Vanguard Hub Corporativo',
    category: 'Redes sociais',
    year: '2024',
    description: 'Gestão completa de redes sociais, produção diária de conteúdo e tráfego pago para atração de líderes e executivos.',
    objective: 'Construir autoridade institucional no LinkedIn e Instagram e acelerar a captação de leads B2B qualificados.',
    strategy: 'Matriz de conteúdo dividida em pílulas de conhecimento, bastidores de eventos corporativos e campanhas de conversão com formulários nativos.',
    results: [
      '+420% no engajamento nos primeiros 90 dias',
      'Custo por Lead reduzido em 38%',
      'Crescimento qualificado de mais de 45 mil seguidores'
    ],
    coverImage: SOCIAL_CONTENT_IMG,
    gallery: [
      SOCIAL_CONTENT_IMG,
      BRAND_CAMPAIGN_IMG,
      AUDIOVISUAL_IMG
    ],
    featured: true,
    published: true,
    order: 4,
    servicesIncluded: ['Gestão de Redes Sociais', 'Produção de Conteúdo', 'Tráfego pago'],
    createdAt: '2024-03-01',
  },
  {
    id: 'proj-5',
    title: 'Cosmic Arena Tour',
    slug: 'cosmic-arena-tour',
    client: 'Starlight Live',
    category: 'Eventos',
    year: '2023',
    description: 'Coordenação técnica, logística de camarins e cenografia para turnê com 6 arenas nacionais.',
    objective: 'Garantir padrão internacional de montagem, segurança e captação de imagem em todas as cidades da turnê.',
    strategy: 'Roteiro técnico minuto a minuto, centralização de fornecedores e equipe dedicada para reels rápidos durante os shows.',
    results: [
      '6 shows com ingressos esgotados',
      'Mais de 90.000 ingressos vendidos na turnê',
      'Conteúdo oficial gerado no próprio dia das apresentações'
    ],
    coverImage: FESTIVAL_STAGE_IMG,
    gallery: [
      FESTIVAL_STAGE_IMG,
      HERO_ASTRONAUT_IMG,
      AUDIOVISUAL_IMG
    ],
    featured: false,
    published: true,
    order: 5,
    servicesIncluded: ['Produção de Eventos', 'Fotografia e Audiovisual'],
    createdAt: '2023-09-12',
  },
  {
    id: 'proj-6',
    title: 'Aceleração de Tráfego Black Friday',
    slug: 'aceleracao-trafego-black-friday',
    client: 'Nexus E-Commerce',
    category: 'Tráfego pago',
    year: '2023',
    description: 'Planejamento e execução de campanhas de tráfego pago no Meta Ads e Google Ads para período de alta demanda.',
    objective: 'Maximizar ROAS mantendo CAC controlado durante a semana mais competitiva do ano.',
    strategy: 'Fase de aquecimento de públicos em outubro, distribuição de vídeos de antecipação e disparo de campanhas com catálogo dinâmico.',
    results: [
      'ROAS médio de 7.4x durante a campanha',
      'Recorde histórico de faturamento da empresa',
      'Mais de 150 mil cliques qualificados'
    ],
    coverImage: HERO_ASTRONAUT_IMG,
    gallery: [
      HERO_ASTRONAUT_IMG,
      SOCIAL_CONTENT_IMG,
      BRAND_CAMPAIGN_IMG
    ],
    featured: false,
    published: true,
    order: 6,
    servicesIncluded: ['Tráfego pago', 'Planejamento de marketing'],
    createdAt: '2023-11-28',
  },
  {
    id: 'proj-7',
    title: 'Brand Refresh & Arquitetura Visual',
    slug: 'brand-refresh-arquitetura-visual',
    client: 'Titanium Engenharia',
    category: 'Branding e criação',
    year: '2024',
    description: 'Redesenho de marca, manual de identidade, tipografia exclusiva e nova linha de papelaria e mídias digitais.',
    objective: 'Alinhar a imagem corporativa aos projetos de alta tecnologia desenvolvidos pela construtora.',
    strategy: 'Imersão nos valores da marca, workshop com sócios e desenvolvimento de sistema visual modular aplicável desde capacetes de obra até totens digitais.',
    results: [
      'Aprovação unânime do conselho diretivo',
      'Adoção de 100% da identidade em todas as filiais'
    ],
    coverImage: BRAND_CAMPAIGN_IMG,
    gallery: [
      BRAND_CAMPAIGN_IMG,
      AUDIOVISUAL_IMG,
      SOCIAL_CONTENT_IMG
    ],
    featured: false,
    published: true,
    order: 7,
    servicesIncluded: ['Branding e criação', 'Planejamento de marketing'],
    createdAt: '2024-02-14',
  },
  {
    id: 'proj-8',
    title: 'Cobertura Audiovisual Sunset Sessions',
    slug: 'sunset-sessions-cobertura',
    client: 'Sunset Club & Lounge',
    category: 'Fotografia',
    year: '2024',
    description: 'Ensaio fotográfico editorial e vídeo highlight com drones ao pôr do sol para projeto musical de música eletrônica.',
    objective: 'Captar a atmosfera única da golden hour e produzir material promocional para venda antecipada das próximas edições.',
    strategy: 'Captação sincronizada de áudio direto da mesa de som dos DJs e pós-produção ágil com entrega das fotos em até 24h após o evento.',
    results: [
      'Mais de 400 fotos em alta resolução entregues',
      'Vídeo teaser alcançou 80 mil plays orgânicos nas primeiras 24 horas'
    ],
    coverImage: FESTIVAL_STAGE_IMG,
    gallery: [
      FESTIVAL_STAGE_IMG,
      BRAND_CAMPAIGN_IMG,
      AUDIOVISUAL_IMG
    ],
    featured: false,
    published: true,
    order: 8,
    servicesIncluded: ['Fotografia e Audiovisual', 'Produção de Conteúdo'],
    createdAt: '2024-07-22',
  }
];

export const initialEvents: EventItem[] = [
  {
    id: 'evt-1',
    title: 'Cosmic Sounds Festival',
    slug: 'cosmic-sounds-festival',
    city: 'Brasília, DF',
    year: '2025',
    category: 'Festival',
    description: 'O maior encontro de música eletrônica e visual arts da região. Produção completa de palco, coordenação de 24 artistas e transmissão multicanal com cobertura cinematográfica.',
    coverImage: FESTIVAL_STAGE_IMG,
    gallery: [FESTIVAL_STAGE_IMG, AUDIOVISUAL_IMG, BRAND_CAMPAIGN_IMG, SOCIAL_CONTENT_IMG],
    slideIntervalSeconds: 4,
    videoItems: [
      {
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        thumbnail: FESTIVAL_STAGE_IMG,
        title: 'Aftermovie Oficial — Cosmic Sounds Festival',
      },
    ],
    attractions: ['Vintage Culture', 'Cat Dealers', 'Dubdogz', 'KVSH'],
    servicesRendered: ['Gestão e produção executiva', 'Coordenação de fornecedores', 'Design e cenografia', 'Produção audiovisual em tempo real'],
    attendance: '35.000 pessoas',
    published: true,
    createdAt: '2025-08-10',
  },
  {
    id: 'evt-2',
    title: 'Conferência Nacional de Inovação',
    slug: 'conferencia-inovacao-2024',
    city: 'Brasília, DF',
    year: '2024',
    category: 'Corporativo',
    description: 'Convenção para 2.500 executivos e fundadores de startups com 3 palcos simultâneos, credenciamento automatizado e transmissão em 4K.',
    coverImage: AUDIOVISUAL_IMG,
    gallery: [AUDIOVISUAL_IMG, BRAND_CAMPAIGN_IMG, SOCIAL_CONTENT_IMG, FESTIVAL_STAGE_IMG],
    slideIntervalSeconds: 5,
    videoItems: [
      {
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        thumbnail: AUDIOVISUAL_IMG,
        title: 'Highlights 4K — Conferência de Inovação',
      },
    ],
    attractions: ['Keynotes internacionais', 'Painelistas de tecnologia e venture capital'],
    servicesRendered: ['Controle logístico', 'Design e cenografia', 'Produção audiovisual', 'Planejamento completo'],
    attendance: '2.500 executivos',
    published: true,
    createdAt: '2024-06-18',
  },
  {
    id: 'evt-3',
    title: 'Tour Sunset Sessions',
    slug: 'tour-sunset-sessions',
    city: 'Florianópolis, SC',
    year: '2024',
    category: 'Show',
    description: 'Produção à beira-mar integrando natureza, iluminação cênica suave e aftermovie em alta definição com captação aérea e cobertura em tempo real.',
    coverImage: FESTIVAL_STAGE_IMG,
    gallery: [FESTIVAL_STAGE_IMG, SOCIAL_CONTENT_IMG, BRAND_CAMPAIGN_IMG],
    slideIntervalSeconds: 4,
    videoItems: [
      {
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        thumbnail: SOCIAL_CONTENT_IMG,
        title: 'Teaser Oficial — Tour Sunset Sessions',
      },
    ],
    attractions: ['DJs de Deep House e Melodic Techno'],
    servicesRendered: ['Coordenação de fornecedores', 'Design cenográfico', 'Cobertura fotográfica e aftermovie'],
    attendance: '8.000 pessoas',
    published: true,
    createdAt: '2024-02-12',
  },
  {
    id: 'evt-4',
    title: 'Noite de Gala Empresarial 10 Anos',
    slug: 'noite-gala-empresarial',
    city: 'Brasília, DF',
    year: '2024',
    category: 'Corporativo',
    description: 'Celebração de uma década de um dos maiores grupos empresariais do Centro-Oeste, com orquestra ao vivo, cenografia imersiva e jantar para 800 convidados VIP.',
    coverImage: BRAND_CAMPAIGN_IMG,
    gallery: [BRAND_CAMPAIGN_IMG, AUDIOVISUAL_IMG, SOCIAL_CONTENT_IMG],
    slideIntervalSeconds: 5,
    attractions: ['Orquestra Sinfônica & Convidados Especiais'],
    servicesRendered: ['Gestão e produção', 'Coordenação de fornecedores', 'Controle logístico e RSVP', 'Produção audiovisual'],
    attendance: '800 convidados',
    published: true,
    createdAt: '2024-12-05',
  },
  {
    id: 'evt-5',
    title: 'Arena Urban Beats',
    slug: 'arena-urban-beats',
    city: 'Belo Horizonte, MG',
    year: '2023',
    category: 'Festival',
    description: 'Festival de cultura urbana reunindo skate, street art ao vivo, hip-hop e batalhas de rima em uma arena de 15.000m².',
    coverImage: FESTIVAL_STAGE_IMG,
    gallery: [FESTIVAL_STAGE_IMG, AUDIOVISUAL_IMG, HERO_ASTRONAUT_IMG],
    slideIntervalSeconds: 4,
    videoItems: [
      {
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
        thumbnail: HERO_ASTRONAUT_IMG,
        title: 'Aftermovie — Arena Urban Beats',
      },
    ],
    attractions: ['Grandes nomes do trap e rap nacional'],
    servicesRendered: ['Planejamento completo', 'Design de cenografia urbana', 'Controle de acesso e logística', 'Conteúdo em tempo real'],
    attendance: '18.000 pessoas',
    published: true,
    createdAt: '2023-10-21',
  }
];

export const initialLeads: LeadItem[] = [
  {
    id: 'lead-1',
    name: 'Carolina Mendes',
    company: 'Nexus Cosméticos',
    email: 'carolina@nexuscosmeticos.com.br',
    phone: '(11) 98765-4321',
    city: 'São Paulo',
    services: ['Gestão de Redes Sociais', 'Produção de Conteúdo', 'Tráfego Pago'],
    budget: 'R$ 2.000 a R$ 5.000/mês',
    deadline: 'Imediato (em até 15 dias)',
    message: 'Queremos profissionalizar nossas postagens e iniciar campanhas de tráfego para a nova linha de skincare.',
    status: 'Novo',
    notes: 'Contato realizado através do formulário do site. Prioridade média.',
    source: 'Website',
    createdAt: '2024-11-04 14:22',
  },
  {
    id: 'lead-2',
    name: 'Rodrigo Takahashi',
    company: 'Prime Eventos e Formaturas',
    email: 'rodrigo@primeeventos.com.br',
    phone: '(19) 99123-8899',
    city: 'Campinas',
    services: ['Produção de Eventos', 'Fotografia e Audiovisual'],
    budget: 'Acima de R$ 10.000',
    deadline: 'Próximos 60 dias',
    message: 'Precisamos de suporte técnico de palco e captação de aftermovie para 3 grandes formaturas em janeiro.',
    status: 'Em atendimento',
    notes: 'Enviado pré-orçamento pelo WhatsApp em 04/11.',
    source: 'Website',
    createdAt: '2024-11-03 10:15',
  },
  {
    id: 'lead-3',
    name: 'Gabriel Siqueira',
    company: 'Barba & Navalha Franquias',
    email: 'gabriel@barbanavalha.com.br',
    phone: '(16) 99877-6655',
    city: 'Ribeirão Preto',
    services: ['Planejamento de Marketing', 'Tráfego Pago'],
    budget: 'R$ 5.000 a R$ 10.000/mês',
    deadline: '30 dias',
    message: 'Buscamos gerar leads qualificados para novas franquias no interior de SP e Paraná.',
    status: 'Proposta enviada',
    notes: 'Apresentação comercial enviada. Reunião de fechamento agendada para sexta-feira.',
    source: 'Website',
    createdAt: '2024-10-29 16:40',
  }
];
