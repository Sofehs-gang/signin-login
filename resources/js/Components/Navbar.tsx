import React from 'react';

const Navbar: React.FC = () => (
  <nav className="nav">
    <a className="nav-brand">Menu</a>
    <div className="nav-links">
      <a className="nav-link primary">Sign In</a>
      <a className="nav-link">Subscription</a>
    </div>
  </nav>
);

export default Navbar;
