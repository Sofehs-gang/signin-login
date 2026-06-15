import React from 'react';

const Background: React.FC = () => (
  <>
    <div className="bg-layer"><div className="bg-gradient" /></div>
    <div className="bg-texture" />
    <div className="bg-particles">
      <span className="bg-particle" /><span className="bg-particle" />
      <span className="bg-particle" /><span className="bg-particle" />
    </div>
  </>
);

export default Background;
