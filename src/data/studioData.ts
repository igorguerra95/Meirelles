import heroProjetoAutoral from '../assets/images/hero_projeto_autoral_1795805246447.jpg';
import projetoResidencialIpanema from '../assets/images/projeto_residencial_ipanema_1795805247051.jpg';
import projetoComercialGaleria from '../assets/images/projeto_comercial_galeria_1795805246579.jpg';
import projetoResidencialJardins from '../assets/images/projeto_residencial_jardins_1795805247257.jpg';
import projetoComercialAtelier from '../assets/images/projeto_comercial_atelier_1795805247829.jpg';
import retratoMirelleMeirelles from '../assets/images/retrato_mirelle_meirelles_1795805248695.jpg';
import type { ProcessStep, Project, StudioMetric } from '../types';

export const STUDIO_PORTRAIT = {
  src: retratoMirelleMeirelles,
  alt: 'Mirelle Meirelles em seu estúdio de design de interiores cercada por amostras de pedra natural e madeira',
};

export const HERO_FEATURED_PROJECT: Project = {
  id: 'pavilhao-alvorada',
  title: 'Pavilhão Alvorada',
  category: 'Residencial',
  location: 'São Paulo, SP',
  year: '2026',
  area: '420 m²',
  summary:
    'Integração entre concreto aparente, travertino grafite levigado e marcenaria em carvalho defumado em diálogo contínuo com o jardim.',
  narrative:
    'Concebida para colecionadores de arte contemporânea, a residência prioriza planos arquitetônicos puros e iluminação natural filtrada. A parede monolítica em travertino cinza ancora o estar principal sem ruídos visuais.',
  materials: ['Travertino Grafite', 'Carvalho Defumado', 'Microcimento Gelo'],
  image: heroProjetoAutoral,
  imageAlt:
    'Sala de estar minimalista com parede em travertino grafite, piso em microcimento claro e vista ampla para jardim tropical',
  featured: true,
};

export const PORTFOLIO_PROJECTS: Project[] = [
  HERO_FEATURED_PROJECT,
  {
    id: 'residencia-ipanema',
    title: 'Residência Ipanema',
    category: 'Residencial',
    location: 'Rio de Janeiro, RJ',
    year: '2025',
    area: '340 m²',
    summary:
      'Atmosfera costeira serena estruturada por painéis em nogueira escura, reboco mineral claro e mesa monolítica em calcário.',
    narrative:
      'O layout reordena a planta original para ampliar a incidência de luz atlântica sobre o eixo social. Cortinas em linho cru modulam a luminosidade ao longo do dia enquanto a marcenaria escura emoldura a vista.',
    materials: ['Calcário Levigado', 'Nogueira Escura', 'Linho Natural'],
    image: projetoResidencialIpanema,
    imageAlt:
      'Área social residencial integrada com mesa de jantar em pedra clara, painéis escuros e grandes vãos para o mar',
  },
  {
    id: 'galeria-monolito',
    title: 'Galeria Monólito',
    category: 'Comercial',
    location: 'São Paulo, SP',
    year: '2025',
    area: '580 m²',
    summary:
      'Espaço expositivo e recepção corporativa definidos por geometria linear em iluminação embutida e balcão monolítico em ardósia.',
    narrative:
      'Desenvolvida para abrigar exposições temporárias e atendimento reservado a clientes institucionais, a galeria adota superfícies neutras em branco gelo e grafite que potencializam a leitura das obras.',
    materials: ['Ardósia Escovada', 'Concreto Polido', 'Massa Mineral Gelo'],
    image: projetoComercialGaleria,
    imageAlt:
      'Galeria comercial minimalista com balcão monolítico em pedra grafite, paredes brancas e iluminação linear no teto',
  },
  {
    id: 'refugio-jardins',
    title: 'Suíte & Refúgio Jardins',
    category: 'Residencial',
    location: 'São Paulo, SP',
    year: '2024',
    area: '195 m²',
    summary:
      'Arquitetura íntima marcada por painel ripado em freijó ebanizado, mesas monolíticas em travertino e iluminação indireta em sanca.',
    narrative:
      'Cada elemento foi desenhado sob medida para reduzir estímulos visuais e promover recolhimento. A transição entre madeira texturizada e pedra porosa estabelece equilíbrio térmico e acústico.',
    materials: ['Freijó Ebanizado', 'Travertino Romano', 'Algodão Egípcio'],
    image: projetoResidencialJardins,
    imageAlt:
      'Suíte residencial contemporânea com painel ripado escuro, iluminação indireta suave e enxoval em tons neutros',
  },
  {
    id: 'atelier-vertice',
    title: 'Atelier & Escritório Vértice',
    category: 'Comercial',
    location: 'Curitiba, PR',
    year: '2024',
    area: '460 m²',
    summary:
      'Ambiente executivo e estúdio criativo com estantes em aço carbono enegrecido, mesa em mármore cinza e caixilhos amplos.',
    narrative:
      'O projeto organiza áreas de reunião formal e bancadas de trabalho em planta livre, preservando a permeabilidade visual por meio de serralheria esbelta e tratamento acústico discreto.',
    materials: ['Aço Carbono', 'Mármore Grafite', 'Lã Acústica'],
    image: projetoComercialAtelier,
    imageAlt:
      'Escritório executivo e estúdio com grandes janelas em aço escuro, mesa de mármore grafite e estantes minimalistas',
  },
];

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: 12,
    suffix: '+',
    label: 'Anos de Prática Autoral',
    detail: 'Atuação dedicada a interiores residenciais e comerciais',
  },
  {
    value: 84,
    suffix: '',
    label: 'Projetos Entregues',
    detail: 'Residências, galerias e sedes corporativas executadas',
  },
  {
    value: 18400,
    suffix: ' m²',
    label: 'Área Projetada',
    detail: 'Superfícies concebidas com detalhamento executivo integral',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Direção de Obra',
    detail: 'Acompanhamento direto da concepção à entrega final',
  },
];

export const CREATIVE_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Imersão & Programa',
    description:
      'Leitura minuciosa da arquitetura existente, rotina dos ocupantes, insolação natural e metas funcionais do empreendimento.',
    deliverable: 'Estudo preliminar e diagnóstico espacial',
  },
  {
    number: '02',
    title: 'Conceito & Materialidade',
    description:
      'Definição de volumetria, paleta cromática em grafite e tons minerais, seleção presencial de pedras, madeiras e tecidos.',
    deliverable: 'Anteprojeto e caderno de especificações',
  },
  {
    number: '03',
    title: 'Projeto Executivo',
    description:
      'Compatibilização técnica completa de marcenaria sob medida, luminotécnica arquitetônica, marmoraria e pontos hidráulicos.',
    deliverable: 'Pranchas executivas e memoriais detalhados',
  },
  {
    number: '04',
    title: 'Curadoria & Obra',
    description:
      'Coordenação junto a fornecedores especializados, visitas técnicas periódicas e composição final de mobiliário e objetos de arte.',
    deliverable: 'Entrega técnica e produção final do espaço',
  },
];
