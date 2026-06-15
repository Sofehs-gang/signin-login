import React from 'react';
import type { ThemeId } from '../types/theme';
import { THEME_CARDS } from '../data/themes';
import ThemeCard from './ThemeCard';

export interface GateScreenProps {
  onSelect: (id: ThemeId) => void;
  previewTheme: (id: ThemeId) => void;
  onPreviewClear: () => void;
}

const GateScreen: React.FC<GateScreenProps> = ({ onSelect, previewTheme, onPreviewClear }) => (
  <>
    <div className="gate-title" id="gateTitle">
      <h1>Choose Your World</h1>
      <p>Select a theme to enter the Menuverse. Each world offers a different experience.</p>
    </div>
    <div className="theme-grid" id="themeGrid" onMouseLeave={onPreviewClear}>
      {THEME_CARDS.map((card) => (
        <div key={card.id} onMouseEnter={() => previewTheme(card.id)}>
          <ThemeCard card={card} onClick={onSelect} />
        </div>
      ))}
    </div>
  </>
);

export default GateScreen;
