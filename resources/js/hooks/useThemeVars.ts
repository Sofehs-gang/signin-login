import { useCallback } from 'react';
import type { ThemeDefinition } from '../types/theme';

export function useThemeVars() {
  const applyThemeVars = useCallback((theme: ThemeDefinition): void => {
    const root = document.documentElement;
    root.style.setProperty('--t-bg', theme.bg);
    root.style.setProperty('--t-text', theme.text);
    root.style.setProperty('--t-muted', theme.muted);
    root.style.setProperty('--t-accent', theme.accent);
    root.style.setProperty('--t-input-bg', theme.inputBg);
    root.style.setProperty('--t-input-border', theme.inputBd);
    root.style.setProperty('--t-focus-border', theme.focusBd);
    root.style.setProperty('--t-focus-glow', theme.focusGl);
    root.style.setProperty('--t-btn-bg', theme.btnBg);
    root.style.setProperty('--t-btn-color', theme.btnCol);
    root.style.setProperty('--t-btn-hover', theme.btnHov);
    root.style.setProperty('--t-btn-shadow', theme.btnSh);
    document.body.style.background = theme.bg;
    document.body.style.color = theme.text;

    const bgLayer = document.getElementById('bgLayer');
    if (bgLayer) {
      bgLayer.style.setProperty('--o1', theme.o1);
      bgLayer.style.setProperty('--o2', theme.o2);
      bgLayer.style.setProperty('--o3', theme.o3);
    }
  }, []);

  return { applyThemeVars };
}
