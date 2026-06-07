import React, { useState, useEffect, useRef, useCallback } from 'react';
import './SignLog2.css';

/* ═══════════════════════════════════════
   INPUT FIELD
   ═══════════════════════════════════════ */
const InputField = ({ label, type, placeholder, value, onChange, onFocus, onBlur, autoComplete }) => (
  <div className="form-field">
    <label className="form-label">{label}</label>
    <input
      className="form-input"
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={onFocus}
      onBlur={onBlur}
      autoComplete={autoComplete}
    />
  </div>
);

/* ═══════════════════════════════════════
   CRYSTAL
   ═══════════════════════════════════════ */
const Crystal = () => (
  <div className="crystal-container" id="crystalContainer">
    <div className="crystal" id="crystal">
      <div className="crystal-halo"></div>
      <div className="crystal-face cf-left"></div>
      <div className="crystal-face cf-right"></div>
      <div className="crystal-face cf-top"></div>
      <div className="crystal-face cf-center"></div>
      <div className="crystal-light"></div>
    </div>
  </div>
);

/* ═══════════════════════════════════════
   AUTH LAYOUT
   ═══════════════════════════════════════ */
const AuthLayout = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focusState, setFocusState] = useState('');

  const crystalRef = useRef(null);
  const containerRef = useRef(null);
  const floatRef = useRef(0);
  const rafRef = useRef(null);

  // Float animation
  useEffect(() => {
    const animate = () => {
      floatRef.current += 0.008;
      const y = Math.sin(floatRef.current) * 6;
      const rot = Math.sin(floatRef.current * 0.7) * 1.5;
      const crystal = document.getElementById('crystal');
      if (crystal) {
        crystal.style.transform = `translateY(${y}px) rotate(${rot}deg)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  // Mouse parallax
  useEffect(() => {
    const handleMouseMove = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = ((e.clientX - cx) / cx) * 4;
      const dy = ((e.clientY - cy) / cy) * 4;
      const container = document.getElementById('crystalContainer');
      if (container) {
        container.style.transform = `perspective(400px) rotateY(${dx}deg) rotateX(${-dy}deg)`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Form validity
  const updateValid = useCallback(() => {
    if (email.trim() && password.trim()) {
      setFocusState('form-valid');
    }
  }, [email, password]);

  useEffect(() => {
    if (focusState === 'form-valid' && (!email.trim() || !password.trim())) {
      setFocusState((prev) => (prev === 'form-valid' ? '' : prev));
    }
  }, [email, password, focusState]);

  // Submit animation
  const handleSubmit = useCallback(() => {
    if (!email.trim() || !password.trim()) return;
    const crystal = document.getElementById('crystal');
    if (crystal) {
      crystal.style.transform = 'translateY(-12px) scale(1.08)';
      const light = crystal.querySelector('.crystal-light');
      const halo = crystal.querySelector('.crystal-halo');
      if (light) light.style.opacity = '1';
      if (halo) { halo.style.width = '260px'; halo.style.height = '260px'; }
      setTimeout(() => {
        if (crystal) crystal.style.transform = '';
        if (light) light.style.opacity = '';
        if (halo) { halo.style.width = ''; halo.style.height = ''; }
      }, 800);
    }
  }, [email, password]);

  const stageClass = `main-stage${focusState ? ` ${focusState}` : ''}`;

  return (
    <>
      <div className="bg-layer"><div className="bg-gradient"></div></div>
      <div className="bg-texture"></div>
      <div className="bg-particles">
        <span className="bg-particle"></span><span className="bg-particle"></span>
        <span className="bg-particle"></span><span className="bg-particle"></span>
      </div>

      <nav className="nav">
        <a className="nav-brand">Menu</a>
        <div className="nav-links">
          <a className="nav-link primary">Sign In</a>
          <a className="nav-link">Subscription</a>
        </div>
      </nav>

      <main className={stageClass}>
        <Crystal />

        <div className="text-area">
          <h1>Welcome Back</h1>
          <p>Continue building beautiful menu experiences.</p>
        </div>

        <div className="form-area">
          <InputField
            label="Email" type="email" placeholder="you@example.com"
            value={email} onChange={setEmail}
            onFocus={() => setFocusState('email-focused')}
            onBlur={() => { setFocusState((prev) => (prev === 'email-focused' ? '' : prev)); updateValid(); }}
            autoComplete="email"
          />
          <InputField
            label="Password" type="password" placeholder="········"
            value={password} onChange={setPassword}
            onFocus={() => setFocusState('password-focused')}
            onBlur={() => { setFocusState((prev) => (prev === 'password-focused' ? '' : prev)); updateValid(); }}
            autoComplete="current-password"
          />
          <button className="form-submit" onClick={handleSubmit}>Continue</button>
          <div className="form-links">
            <a className="form-link">Create account</a>
            <a className="form-link">Forgot password</a>
          </div>
        </div>
      </main>
    </>
  );
};

export default AuthLayout;
