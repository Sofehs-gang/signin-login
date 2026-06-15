export interface ThemeDefinition {
  name: string;
  bg: string;
  text: string;
  muted: string;
  accent: string;
  o1: string;
  o2: string;
  o3: string;
  inputBg: string;
  inputBd: string;
  focusBd: string;
  focusGl: string;
  btnBg: string;
  btnCol: string;
  btnHov: string;
  btnSh: string;
}

export type ThemeId = 'noir' | 'paper' | 'neon' | 'kaze' | 'ember';

export interface ThemeCardData {
  id: ThemeId;
  emoji: string;
  name: string;
  tag: string;
  cls: string;
}
