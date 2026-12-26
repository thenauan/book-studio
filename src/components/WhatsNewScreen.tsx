// ===== Tela de novidades =====
// Igual à do Audiobook Player: aparece uma vez depois de o app ser atualizado, com o fundo em movimento na cor de
// destaque. Ao publicar uma versão, acrescente aqui as novidades dela: sem novidades cadastradas, a tela não aparece.
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { AppTitle } from './AppGlyph';
import { AmbientOrbs } from './AmbientOrbs';
import { APP_VERSION } from '../app/screens';

type Notes = { pt: string[]; en: string[] };

const RELEASE_NOTES: Record<string, Notes> = {
  '2.0.0': {
    pt: ['O Audiobook Generator agora é o BookStudio', 'Estúdio: solte e-books ou audiobooks e escolha na primeira tag o que fazer', 'Tradução de e-books com IA ou Google grátis, com custo estimado', 'Texto sincronizado e e-book a partir de audiobooks que você já tem', 'Biblioteca por obra, e-books e textos, com a página de cada livro', 'Explorar: livros e audiobooks gratuitos e à venda'],
    en: ['Audiobook Generator is now BookStudio', 'Studio: drop e-books or audiobooks and choose in the first tag what to do', 'E-book translation with AI or free Google, with cost estimates', 'Synced text and e-books from audiobooks you already have', 'Library by book, e-books and texts, with a page for each book', 'Explore: free and paid books and audiobooks'],
  },
  '1.6.3': {
    pt: ['Tela de novidades depois de cada atualização', 'Telas iniciais e área de arrastar na cor de destaque escolhida', 'Botões dos Ajustes com destaque e sombra', 'Mesmo visual do Audiobook Player'],
    en: ['A what\'s new screen after every update', 'Start screens and the drop area in your chosen accent color', 'Settings buttons with highlight and shadow', 'Same look as the Audiobook Player'],
  },
};

// 2.0.1: a correção e, para quem vem da 1.6, as novidades da 2.0
RELEASE_NOTES['2.0.1'] = {
  pt: ['Biblioteca: o título fica no centro do cabeçalho ao rolar', ...RELEASE_NOTES['2.0.0'].pt],
  en: ['Library: the title stays centered in the header when you scroll', ...RELEASE_NOTES['2.0.0'].en],
};

// 2.1.0: as novidades dela e, para quem vem da 1.6, as da 2.0
RELEASE_NOTES['2.1.0'] = {
  pt: ['Estúdio: o livro novo sai do efeito de luz e entra no topo da lista', 'A luz sobe para o topo quando há livros e volta quando a lista esvazia', 'Adicionar arquivos fica dentro da luz, na própria tela', 'Botão Converter com brilho na borda', 'Animações bem mais rápidas e fluidas', 'Cores de destaque nos tons do ícone: azuis e verdes-azulados', 'Outros apps mostra o Audiobook Player e o novo VideoStudio', 'Continuar uma conversão interrompida não cria mais cópias do arquivo', ...RELEASE_NOTES['2.0.0'].pt],
  en: ['Studio: a new book comes out of the light and lands at the top of the list', 'The light rises to the top when there are books and returns when the list is empty', 'Add files from inside the light, right on the screen', 'Convert button with a glowing edge', 'Much faster and smoother animations', 'Accent colors in the icon\'s tones: blues and teals', 'Other apps shows the Audiobook Player and the new VideoStudio', 'Resuming an interrupted conversion no longer creates copies of the file', ...RELEASE_NOTES['2.0.0'].en],
};

// 2.1.4: modelos gratuitos da NVIDIA NIM e otimizações de tradução
RELEASE_NOTES['2.1.4'] = {
  pt: [
    'Novo provedor gratuito NVIDIA NIM para tradução com IA (Nemotron 3.5 Super 120B, Nemotron 3.5 Lightning, Qwen 4 35B e Laguna XS 2.1)',
    'Provedores e modelos gratuitos sinalizados como "Grátis" nos Ajustes de IA, ocultando o limite de gasto em dólar',
    'Conexão otimizada com a NVIDIA NIM e com o Google Tradutor grátis (ritmo adaptativo, reaproveitamento parcial de lotes e proteção contra travamentos)',
  ],
  en: [
    'New free NVIDIA NIM provider for AI translation (Nemotron 3.5 Super 120B, Nemotron 3.5 Lightning, Qwen 4 35B and Laguna XS 2.1)',
    'Free providers and models are clearly marked as "Free" in AI Settings, hiding the USD spending limit',
    'Optimized NVIDIA NIM and free Google Translate connections (adaptive pacing, partial batch reuse and anti-stall safeguards)',
  ],
};

// 2.1.5: Modo Turbo multi-modelo, perfis de velocidade para todos os provedores e aviso de cota
RELEASE_NOTES['2.1.5'] = {
  pt: [
    'Modo Turbo na NVIDIA NIM: usa 3 modelos gratuitos ao mesmo tempo em paralelo para traduzir livros muito mais rápido',
    'Perfis de velocidade otimizados para TODOS os provedores (OpenAI, Claude, Gemini, DeepSeek, Mistral, OpenRouter, NVIDIA NIM e Ollama) com lotes maiores e concorrência ajustada aos limites de cada API',
    'Aviso antecipado de cota na estimativa quando o e-book é muito grande para uma sessão/cota gratuita (com retomada automática pelo cache)',
  ],
  en: [
    'NVIDIA NIM Turbo Mode: runs 3 free models simultaneously in parallel to translate books much faster',
    'Optimized speed profiles for ALL providers (OpenAI, Claude, Gemini, DeepSeek, Mistral, OpenRouter, NVIDIA NIM and Ollama) with larger batches and API-tuned concurrency',
    'Upfront quota warning in conversion estimates when an e-book is very large for a free session/quota (with automatic cache resume)',
  ],
};

const KEY = 'app_last_seen_version';
const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* bloqueado */ } };

function initialVisible(): boolean {
  const seen = read(KEY);
  // Sem versão gravada: quem acabou de instalar (ainda sem boas-vindas) não precisa das novidades; quem já usava, sim
  if (!seen && read('has_seen_welcome_v3') !== 'true') { write(KEY, APP_VERSION); return false; }
  if (seen === APP_VERSION) return false;
  if (!RELEASE_NOTES[APP_VERSION]) { write(KEY, APP_VERSION); return false; }
  return true;
}

export function WhatsNewScreen() {
  const [visible, setVisible] = useState(initialVisible);
  const lang = (read('app_interface_lang') || 'pt-BR').startsWith('pt') ? 'pt' : 'en';
  const notes = RELEASE_NOTES[APP_VERSION]?.[lang] ?? [];
  const close = () => { write(KEY, APP_VERSION); setVisible(false); };
  const title = lang === 'pt' ? `App atualizado para a versão ${APP_VERSION}` : `App updated to version ${APP_VERSION}`;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="whats-new"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          className="fixed inset-0 z-[9800] overflow-y-auto bg-mica text-[var(--text-main)] select-none isolate"
        >
          <AmbientOrbs className="fixed" intensity={0.75} palette="multi" />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            className="relative w-full max-w-xl mx-auto min-h-full flex flex-col items-center justify-center text-center px-6 py-12"
          >
            <AppTitle size={42} className="mb-2" />
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight mt-1">{title}</h2>
            {/* Vidro claro, sem sombra: deixa ver o fundo em movimento */}
            <ul
              className="w-full max-w-md mt-7 p-2 rounded-[26px] bg-[var(--ios-fill)] text-left rtl:text-right"
              style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
            >
              {notes.map(note => (
                <li key={note} className="flex items-start gap-3 px-3 py-2.5 text-sm sm:text-[15px] leading-snug text-[var(--text-main)]/90">
                  <span aria-hidden="true" className="mt-[0.45em] w-1.5 h-1.5 rounded-full bg-current opacity-70 shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <motion.button
              type="button"
              data-press="true"
              data-hover-grow
              onClick={close}
              className="mt-8 h-12 px-6 rounded-full bg-winblue/30 hover:bg-winblue/40 backdrop-blur-3xl text-[var(--text-main)] shadow-lg font-semibold text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer"
            >
              <span>{lang === 'pt' ? 'Ir para o app' : 'Go to the app'}</span>
              <ArrowRight size={18} className="shrink-0 text-[var(--text-main)] rtl:rotate-180" />
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default WhatsNewScreen;
