// Apps do mesmo autor exibidos em "Outros Apps"
export interface OtherApp {
  id: string;
  name: string;
  owner: string;
  icon: string;
  /** Repositório no GitHub */
  url: string;
  /** Site do app (só o Audiobook Player tem: os outros se baixam no GitHub) */
  webUrl?: string;
  /** Onde baixar a versão mais recente */
  downloadUrl: string;
  description: string;
  details: [label: string, value: string][];
}

export const OTHER_APPS: OtherApp[] = [
  {
    id: 'audiobook-player',
    name: 'Audiobook Player',
    owner: 'thenauan',
    icon: '/apps/audiobook-player.png',
    url: 'https://github.com/thenauan/audiobook-player',
    webUrl: 'https://thenauan.github.io/audiobook-player/',
    downloadUrl: 'https://github.com/thenauan/audiobook-player/releases/latest',
    description: 'Reprodutor de audiobooks gratuito com capítulos, texto sincronizado, marcações, fila, timer de sono e coleções.',
    details: [
      ['Plataformas', 'Web/PWA, Windows, macOS, Linux'],
      ['Idiomas', 'PT, EN, ES, RU, AR'],
      ['Licença', 'MIT'],
    ],
  },
  {
    id: 'video-studio',
    name: 'VideoStudio',
    owner: 'thenauan',
    icon: '/apps/video-studio.png',
    url: 'https://github.com/thenauan/video-studio',
    downloadUrl: 'https://github.com/thenauan/video-studio/releases/latest',
    description: 'Baixa, converte, corta, legenda e transcreve vídeos e áudios de mais de mil sites.',
    details: [
      ['Plataformas', 'Windows, macOS, Linux'],
      ['Idiomas', 'PT, EN e tradução automática'],
      ['Licença', 'MIT'],
    ],
  },
];
