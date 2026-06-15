import React from 'react';
import type { ThemeCardData, ThemeId } from '../types/theme';

export interface ThemeCardComponentProps {
  card: ThemeCardData;
  onClick: (id: ThemeId) => void;
}

const ThemeCard: React.FC<ThemeCardComponentProps> = ({ card, onClick }) => (
  <div className={`theme-card ${card.cls}`} onClick={() => onClick(card.id)}>
    <div className="theme-card-preview">{card.emoji}</div>
    <div className="theme-card-label">
      <div className="theme-card-name">{card.name}</div>
      <div className="theme-card-tag">{card.tag}</div>
    </div>
  </div>
);

export default ThemeCard;
