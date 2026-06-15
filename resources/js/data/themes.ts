import type { ThemeDefinition, ThemeId, ThemeCardData } from '../types/theme';

export const THEMES: Record<ThemeId, ThemeDefinition> = {
  noir: {
    name: 'NOIR', bg: '#08080c', text: '#e8e4f0', muted: 'rgba(255,255,255,.3)', accent: '#c9a84c',
    o1: 'rgba(200,160,100,.08)', o2: 'rgba(160,130,80,.05)', o3: 'rgba(180,150,100,.04)',
    inputBg: 'rgba(255,255,255,.04)', inputBd: 'rgba(255,255,255,.08)',
    focusBd: 'rgba(200,160,100,.35)', focusGl: 'rgba(200,160,100,.08)',
    btnBg: '#fff', btnCol: '#08080c', btnHov: 'rgba(200,160,100,.9)', btnSh: 'rgba(200,160,100,.2)',
  },
  paper: {
    name: 'PAPER', bg: '#f9f7f2', text: '#4a2020', muted: 'rgba(74,32,32,.35)', accent: '#8b1a1a',
    o1: 'rgba(180,150,130,.06)', o2: 'rgba(160,140,120,.04)', o3: 'rgba(200,170,150,.03)',
    inputBg: 'rgba(139,26,26,.03)', inputBd: 'rgba(139,26,26,.1)',
    focusBd: 'rgba(139,26,26,.25)', focusGl: 'rgba(139,26,26,.05)',
    btnBg: '#8b1a1a', btnCol: '#fff', btnHov: '#6b1010', btnSh: 'rgba(139,26,26,.2)',
  },
  neon: {
    name: 'NEON', bg: '#060614', text: '#e0f0f8', muted: 'rgba(0,240,255,.3)', accent: '#00f0ff',
    o1: 'rgba(0,240,255,.06)', o2: 'rgba(180,40,200,.04)', o3: 'rgba(0,200,240,.03)',
    inputBg: 'rgba(0,240,255,.03)', inputBd: 'rgba(0,240,255,.1)',
    focusBd: 'rgba(0,240,255,.3)', focusGl: 'rgba(0,240,255,.08)',
    btnBg: '#00f0ff', btnCol: '#060614', btnHov: 'rgba(0,255,255,.85)', btnSh: 'rgba(0,240,255,.25)',
  },
  kaze: {
    name: 'KAZE', bg: '#f9f8f6', text: '#2c2c2c', muted: 'rgba(44,44,44,.3)', accent: '#999',
    o1: 'rgba(160,150,140,.04)', o2: 'rgba(140,130,120,.03)', o3: 'rgba(180,170,160,.02)',
    inputBg: 'rgba(0,0,0,.02)', inputBd: 'rgba(0,0,0,.06)',
    focusBd: 'rgba(0,0,0,.15)', focusGl: 'rgba(0,0,0,.03)',
    btnBg: '#2c2c2c', btnCol: '#fff', btnHov: '#1a1a1a', btnSh: 'rgba(0,0,0,.12)',
  },
  ember: {
    name: 'EMBER', bg: '#0d0604', text: '#f0e8e0', muted: 'rgba(220,100,40,.3)', accent: '#e86030',
    o1: 'rgba(220,100,40,.08)', o2: 'rgba(200,80,30,.05)', o3: 'rgba(240,120,50,.03)',
    inputBg: 'rgba(220,100,40,.04)', inputBd: 'rgba(220,100,40,.1)',
    focusBd: 'rgba(220,100,40,.3)', focusGl: 'rgba(220,100,40,.08)',
    btnBg: '#e86030', btnCol: '#fff', btnHov: '#c04020', btnSh: 'rgba(220,100,40,.25)',
  },
};

export const THEME_CARDS: ThemeCardData[] = [
  { id: 'noir', emoji: '🥩', name: 'NOIR', tag: 'Luxury Dining', cls: 'tc-noir' },
  { id: 'paper', emoji: '☕', name: 'PAPER', tag: 'Vintage Café', cls: 'tc-paper' },
  { id: 'neon', emoji: '🍸', name: 'NEON', tag: 'Night Bar', cls: 'tc-neon' },
  { id: 'kaze', emoji: '🍵', name: 'KAZE', tag: 'Japanese Minimal', cls: 'tc-kaze' },
  { id: 'ember', emoji: '🔥', name: 'EMBER', tag: 'Steakhouse', cls: 'tc-ember' },
];
