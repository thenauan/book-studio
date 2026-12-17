// Símbolo do app em 2D, sem fundo e numa cor só (a do texto, então acompanha o tema): livro aberto com a estrela de IA, recortada
// na forma. `size` é a altura; a largura acompanha a proporção do desenho
const VIEWBOX = '0 0 130 100';
const PATH = 'M65 12C53 3 34 -1 12 1Q0 2 0 14V75Q0 87 12 86C34 84 52 88 65 100C78 88 96 84 118 86Q130 87 130 75V14Q130 2 118 1C96 -1 77 3 65 12ZM61.6 15.4A3.4 3.4 0 0 1 68.4 15.4C68.4 37.6 79.4 48.6 101.6 48.6A3.4 3.4 0 0 1 101.6 55.4C79.4 55.4 68.4 66.4 68.4 88.6A3.4 3.4 0 0 1 61.6 88.6C61.6 66.4 50.6 55.4 28.4 55.4A3.4 3.4 0 0 1 28.4 48.6C50.6 48.6 61.6 37.6 61.6 15.4Z';

export function AppGlyph({ size, className }: { size?: number | string; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={VIEWBOX}
      style={{ height: size ?? 24, width: 'auto' }}
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d={PATH} fillRule="evenodd" />
    </svg>
  );
}

// Título do app: o símbolo e "Studio" colados e da mesma altura (o símbolo tem a altura das maiúsculas), na mesma
// letra do título do Audiobook Player (a do sistema, em peso 900). `size` é o tamanho da letra
export function AppTitle({ size, className = '' }: { size: number | string; className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-[2px] leading-none tracking-tight whitespace-nowrap ${className}`} style={{ fontSize: size }} aria-label="BookStudio" translate="no">
      <AppGlyph size="0.72em" className="shrink-0" />
      <span className="brand-wordmark" aria-hidden="true">Studio</span>
    </span>
  );
}

export default AppGlyph;

// Só as estrelas de IA do símbolo (sem as ondas): ícone do Conversor e dos botões de converter
export function AiStarsIcon({ size = 18, className }: { size?: number; strokeWidth?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 2.5Q11.2 8.8 17.5 10Q11.2 11.2 10 17.5Q8.8 11.2 2.5 10Q8.8 8.8 10 2.5Z" strokeWidth={1.8} />
      <path d="M18 14.5Q18.5 17 21 17.5Q18.5 18 18 20.5Q17.5 18 15 17.5Q17.5 17 18 14.5Z" strokeWidth={1.5} />
    </svg>
  );
}
