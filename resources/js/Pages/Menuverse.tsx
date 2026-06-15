import React, { useState, useEffect, useCallback } from 'react';
import { Head } from '@inertiajs/react';
import type { ThemeId, ThemeDefinition } from '../types/theme';
import { THEMES } from '../data/themes';
import { Background, Navbar } from '../Components/Layout';
import GateScreen from '../Components/GateScreen';
import LoginScreen from '../Components/LoginScreen';
import { useThemeVars } from '../hooks/useThemeVars';

const Menuverse: React.FC = () => {
  const [activeTheme, setActiveTheme] = useState<ThemeId | null>(null);
  const [previewId, setPreviewId] = useState<ThemeId | null>(null);
  const { applyThemeVars } = useThemeVars();

  const displayThemeId: ThemeId = activeTheme ?? previewId ?? 'noir';
  const t: ThemeDefinition = THEMES[displayThemeId];

  useEffect((): void => {
    applyThemeVars(t);
  }, [displayThemeId, t, applyThemeVars]);

  const handleSelect = useCallback((id: ThemeId): void => {
    setActiveTheme(id);
    setPreviewId(null);
    applyThemeVars(THEMES[id]);
  }, [applyThemeVars]);

  const handleBack = useCallback((): void => {
    setActiveTheme(null);
    applyThemeVars(THEMES.noir);
  }, [applyThemeVars]);

  const handlePreview = useCallback((id: ThemeId): void => {
    if (!activeTheme) setPreviewId(id);
  }, [activeTheme]);

  const handlePreviewClear = useCallback((): void => {
    if (!activeTheme) setPreviewId(null);
  }, [activeTheme]);

  return (
    <>
      <Head title="Choose Your World" />
      <Background />
      <Navbar />

      <main className="main-stage" id="mainStage">
        {activeTheme ? (
          <LoginScreen theme={THEMES[activeTheme]} themeId={activeTheme} onBack={handleBack} />
        ) : (
          <GateScreen
            onSelect={handleSelect}
            previewTheme={handlePreview}
            onPreviewClear={handlePreviewClear}
          />
        )}
      </main>
    </>
  );
};

export default Menuverse;
