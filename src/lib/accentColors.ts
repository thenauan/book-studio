// Cor de destaque: só cores da paleta do próprio app (azuis e verdes-azulados).
// hex: tema claro (legível sobre branco); dark: tema escuro; sober*: com "Aumentar contraste" do sistema
export const DEFAULT_ACCENT = 'blue';
export const ACCENT_COLORS: Record<string, { name: string; hex: string; dark: string; soberLight: string; soberDark: string }> = {
  blue: { name: 'Azul', hex: '#0066CC', dark: '#0A84FF', soberLight: '#0040DD', soberDark: '#409CFF' },
  sky: { name: 'Azul-claro', hex: '#0077B6', dark: '#4DB5FF', soberLight: '#005A8C', soberDark: '#85CCFF' },
  navy: { name: 'Azul-marinho', hex: '#1B4585', dark: '#6C93D6', soberLight: '#12305E', soberDark: '#9BB7E6' },
  cyan: { name: 'Ciano', hex: '#007A8A', dark: '#32C5DB', soberLight: '#005B68', soberDark: '#74DCEB' },
  teal: { name: 'Verde-azulado', hex: '#0B7A6F', dark: '#2BC4B0', soberLight: '#075A52', soberDark: '#6FDCCD' },
};
// Cores que saíram da lista: cada uma vira a mais próxima das atuais
const ANTIGAS: Record<string, string> = { green: 'teal', emerald: 'teal' };
/** A cor gravada, se ainda existe; senão a equivalente atual */
export const accentValida = (cor: string | null | undefined): string => {
  const c = cor || DEFAULT_ACCENT;
  return ACCENT_COLORS[c] ? c : ANTIGAS[c] || DEFAULT_ACCENT;
};
