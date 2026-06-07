import React, { useState, useEffect, useRef, useCallback } from 'react';
import './SignLog2.css';

/* ═══════════════════════════════════════
   TYPES
   ═══════════════════════════════════════ */

type FocusState = '' | 'email-focused' | 'password-focused' | 'form-valid';

interface InputFieldProps {
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  autoComplete: string;
}

/* ═══════════════════════════════════════
   INPUT FIELD
   ═══════════════════════════════════════ */

const InputField: React.FC<InputFieldProps> = ({
  label, type, placeholder, value, onChange, onFocus, onBlur, autoComplete,
}) => (
  <div className="form-field">
    <label className="form-label">{label}</label>
    <input
      className="form-input"
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e: React.ChangeEvent<HTMLInputElement>): void => onChange(e.target.value)}
      onFocus={onFocus}
      onBlur={onBlur}
      autoComplete={autoComplete}
    />
  </div>
);

/* ═══════════════════════════════════════
   CRYSTAL
   ═══════════════════════════════════════ */

const Crystal: React.FC = () => (
  <div className="crystal-container" id="crystalContainer">
    <div className="crystal" id="crystal">
      <div className="crystal-halo" />
      <div className="crystal-face cf-left" />
      <div className="crystal-face cf-right" />
      <div className="crystal-face cf-top" />
      <div className="crystal-face cf-center" />
      <div className="crystal-light" />
    </div>
  </div>
);

/* ═══════════════════════════════════════
   AUTH LAYOUT
   ═══════════════════════════════════════ */

const AuthLayout: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [focusState, setFocusState] = useState<FocusState>('');

  const floatRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  // Float animation
  useEffect((): (() => void) => {
    const animate = (): void => {
      floatRef.current += 0.008;
      const y: number = Math.sin(floatRef.current) * 6;
      const rot: number = Math.sin(floatRef.current * 0.7) * 1.5;
      const crystal: HTMLElement | null = document.getElementById('crystal');
      if (crystal) {
        crystal.style.transform = `translateY(${y}px) rotate(${rot}deg)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return (): void => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Mouse parallax
  useEffect((): (() => void) => {
    const handleMouseMove = (e: MouseEvent): void => {
      const cx: number = window.innerWidth / 2;
      const cy: number = window.innerHeight / 2;
      const dx: number = ((e.clientX - cx) / cx) * 4;
      const dy: number = ((e.clientY - cy) / cy) * 4;
      const container: HTMLElement | null = document.getElementById('crystalContainer');
      if (container) {
        container.style.transform = `perspective(400px) rotateY(${dx}deg) rotateX(${-dy}deg)`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return (): void => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Form validity
  const updateValid = useCallback((): void => {
    if (email.trim() && password.trim()) {
      setFocusState('form-valid');
    }
  }, [email, password]);

  useEffect((): void => {
    if (focusState === 'form-valid' && (!email.trim() || !password.trim())) {
      setFocusState('');
    }
  }, [email, password, focusState]);

  // Submit animation
  const handleSubmit = useCallback((): void => {
    if (!email.trim() || !password.trim()) return;
    const crystal: HTMLElement | null = document.getElementById('crystal');
    if (crystal) {
      crystal.style.transform = 'translateY(-12px) scale(1.08)';
      const light: Element | null = crystal.querySelector('.crystal-light');
      const halo: HTMLElement | null = crystal.querySelector('.crystal-halo');
      if (light instanceof HTMLElement) light.style.opacity = '1';
      if (halo) { halo.style.width = '260px'; halo.style.height = '260px'; }
      setTimeout((): void => {
        crystal.style.transform = '';
        if (light instanceof HTMLElement) light.style.opacity = '';
        if (halo) { halo.style.width = ''; halo.style.height = ''; }
      }, 800);
    }
  }, [email, password]);

  const stageClass: string = `main-stage${focusState ? ` ${focusState}` : ''}`;

  return (
    <>
      <div className="bg-layer"><div className="bg-gradient" /></div>
      <div className="bg-texture" />
      <div className="bg-particles">
        <span className="bg-particle" /><span className="bg-particle" />
        <span className="bg-particle" /><span className="bg-particle" />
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
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={setEmail}
            onFocus={(): void => setFocusState('email-focused')}
            onBlur={(): void => {
              setFocusState((prev: FocusState): FocusState =>
                prev === 'email-focused' ? '' : prev);
              updateValid();
            }}
            autoComplete="email"
          />
          <InputField
            label="Password"
            type="password"
            placeholder="········"
            value={password}
            onChange={setPassword}
            onFocus={(): void => setFocusState('password-focused')}
            onBlur={(): void => {
              setFocusState((prev: FocusState): FocusState =>
                prev === 'password-focused' ? '' : prev);
              updateValid();
            }}
            autoComplete="current-password"
          />
          <button className="form-submit" onClick={handleSubmit} type="button">
            Continue
          </button>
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
