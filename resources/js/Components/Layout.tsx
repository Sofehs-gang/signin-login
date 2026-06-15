import React from 'react';

export const Background: React.FC = () => (
  <>
    <div className="bg-layer" id="bgLayer">
      <div className="bg-orb" />
      <div className="bg-orb" />
      <div className="bg-orb" />
    </div>
    <div className="bg-grain" />
    <div className="stars">
      {Array.from({ length: 6 }, (_, i: number) => (
        <span key={i} className="star" />
      ))}
    </div>
  </>
);

export const Navbar: React.FC = () => (
  <nav className="nav">
    <a className="nav-brand">Menu</a>
    <div className="nav-links">
      <a className="nav-link primary">Sign In</a>
      <a className="nav-link">Subscription</a>
    </div>
  </nav>
);
