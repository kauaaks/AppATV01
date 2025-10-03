// Constantes do aplicativo
export const APP_CONSTANTS = {
  APP_NAME: 'App Estiloso',
  VERSION: '1.0.0',
  AUTHOR: 'Seu Nome',
};

// URLs de imagens (pode ser substituído por imagens locais)
export const IMAGE_URLS = {
  GALLERY: [
    'https://picsum.photos/300/200?random=1',
    'https://picsum.photos/300/200?random=2',
    'https://picsum.photos/300/200?random=3',
    'https://picsum.photos/300/200?random=4',
    'https://picsum.photos/300/200?random=5',
    'https://picsum.photos/300/200?random=6',
  ],
  AVATAR: 'https://picsum.photos/100/100?random=avatar',
  COVER: 'https://picsum.photos/400/200?random=cover',
};

// Dados mock para features
export const FEATURES = [
  {
    id: 1,
    icon: 'palette',
    title: 'Design Moderno',
    description: 'Interface limpa e contemporânea com cores vibrantes',
    color: '#6a51af',
  },
  {
    id: 2,
    icon: 'navigation',
    title: 'Navegação Fluida',
    description: 'Transições suaves entre diferentes seções do app',
    color: '#e91e63',
  },
  {
    id: 3,
    icon: 'security',
    title: 'Segurança',
    description: 'Seus dados protegidos com as melhores práticas',
    color: '#4caf50',
  },
  {
    id: 4,
    icon: 'speed',
    title: 'Performance',
    description: 'Experiência rápida e responsiva em todos os dispositivos',
    color: '#ff9800',
  },
];

// Textos comuns
export const TEXTS = {
  WELCOME: {
    title: 'Bem-vindo ao App Estiloso',
    subtitle: 'Explore nosso conteúdo incrível',
  },
  FEATURES: {
    title: 'Nossos Recursos',
    subtitle: 'Tudo o que você precisa em um só lugar',
  },
  BUTTONS: {
    NEXT: 'Próxima Página',
    BACK: 'Voltar',
    HOME: 'Página Inicial',
    EXPLORE: 'Explorar',
  },
};

// Configurações de estilo
export const STYLE_CONFIG = {
  GRADIENT: ['#667eea', '#764ba2'],
  ANIMATION_DURATION: 300,
  CARD_ELEVATION: 3,
  BORDER_RADIUS: 12,
};

export default {
  APP_CONSTANTS,
  IMAGE_URLS,
  FEATURES,
  TEXTS,
  STYLE_CONFIG,
};