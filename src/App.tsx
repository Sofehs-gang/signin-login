import React, { useState, useEffect, useCallback } from 'react';

/* ═══════════════════════════════════════
   TYPES
   ═══════════════════════════════════════ */

interface ThemeDefinition {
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

type ThemeId = 'noir' | 'paper' | 'neon' | 'kaze' | 'ember';

interface ThemeCardData {
  id: ThemeId;
  emoji: string;
  name: string;
  tag: string;
  cls: string;
}

interface FormInputProps {
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
}

interface LoginScreenProps {
  theme: ThemeDefinition;
  onBack: () => void;
}

interface ThemeCardComponentProps {
  card: ThemeCardData;
  onClick: (id: ThemeId) => void;
}

interface GateScreenProps {
  onSelect: (id: ThemeId) => void;
  previewTheme: (id: ThemeId) => void;
  onPreviewClear: () => void;
}

/* ═══════════════════════════════════════
   THEME DEFINITIONS
   ═══════════════════════════════════════ */

const THEMES: Record<ThemeId, ThemeDefinition> = {
  noir: {
    name: 'NOIR', bg: '#08080c', text: '#e8e4f0', muted: 'rgba(255,255,255,.3)', accent: '#c9a84c',
    o1: 'rgba(200,160,100,.08)', o2: 'rgba(160,130,80,.05)', o3: 'rgba(180,150,100,.04)',
    inputBg: 'rgba(255,255,255,.04)', inputBd: 'rgba(255,255,255,.08)',
    focusBd: 'rgba(200,160,100,.35)', focusGl: 'rgba(200,160,100,.08)',
    btnBg: '#fff', btnCol: '#08080c', btnHov: 'rgba(200,160,100,.9)', btnSh: 'rgba(200,160,100,.2)',
  },
  paper: {
    name: 'PAPER', bg: '#f9f7f2', text: '#4a2020', muted: 'rgba(74,32,32,.35)', accent: '#8b1a1a',
    o1: 'rgba(180,150,130,.06)', o2: 'rgba(160,140,120,.04)', o3: 'rgba(200,170,150,.03)',
    inputBg: 'rgba(139,26,26,.03)', inputBd: 'rgba(139,26,26,.1)',
    focusBd: 'rgba(139,26,26,.25)', focusGl: 'rgba(139,26,26,.05)',
    btnBg: '#8b1a1a', btnCol: '#fff', btnHov: '#6b1010', btnSh: 'rgba(139,26,26,.2)',
  },
  neon: {
    name: 'NEON', bg: '#060614', text: '#e0f0f8', muted: 'rgba(0,240,255,.3)', accent: '#00f0ff',
    o1: 'rgba(0,240,255,.06)', o2: 'rgba(180,40,200,.04)', o3: 'rgba(0,200,240,.03)',
    inputBg: 'rgba(0,240,255,.03)', inputBd: 'rgba(0,240,255,.1)',
    focusBd: 'rgba(0,240,255,.3)', focusGl: 'rgba(0,240,255,.08)',
    btnBg: '#00f0ff', btnCol: '#060614', btnHov: 'rgba(0,255,255,.85)', btnSh: 'rgba(0,240,255,.25)',
  },
  kaze: {
    name: 'KAZE', bg: '#f9f8f6', text: '#2c2c2c', muted: 'rgba(44,44,44,.3)', accent: '#999',
    o1: 'rgba(160,150,140,.04)', o2: 'rgba(140,130,120,.03)', o3: 'rgba(180,170,160,.02)',
    inputBg: 'rgba(0,0,0,.02)', inputBd: 'rgba(0,0,0,.06)',
    focusBd: 'rgba(0,0,0,.15)', focusGl: 'rgba(0,0,0,.03)',
    btnBg: '#2c2c2c', btnCol: '#fff', btnHov: '#1a1a1a', btnSh: 'rgba(0,0,0,.12)',
  },
  ember: {
    name: 'EMBER', bg: '#0d0604', text: '#f0e8e0', muted: 'rgba(220,100,40,.3)', accent: '#e86030',
    o1: 'rgba(220,100,40,.08)', o2: 'rgba(200,80,30,.05)', o3: 'rgba(240,120,50,.03)',
    inputBg: 'rgba(220,100,40,.04)', inputBd: 'rgba(220,100,40,.1)',
    focusBd: 'rgba(220,100,40,.3)', focusGl: 'rgba(220,100,40,.08)',
    btnBg: '#e86030', btnCol: '#fff', btnHov: '#c04020', btnSh: 'rgba(220,100,40,.25)',
  },
};

/* ═══════════════════════════════════════
   FORM INPUT
   ═══════════════════════════════════════ */

const FormInput: React.FC<FormInputProps> = ({ label, type, placeholder, value, onChange, autoComplete }) => (
  <div>
    <div className="login-label">{label}</div>
    <input
      className="login-input"
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
      autoComplete={autoComplete}
    />
  </div>
);

/* ═══════════════════════════════════════
   LOGIN SCREEN
   ═══════════════════════════════════════ */

const LoginScreen: React.FC<LoginScreenProps> = ({ theme, onBack }) => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  return (
    <div className="login-panel active">
      <button className="login-back" onClick={onBack}>
        Back to worlds
      </button>
      <div className="login-world-name">{theme.name}</div>
      <div className="login-form">
        <FormInput label="Email" type="email" placeholder="you@example.com" value={email} onChange={setEmail} autoComplete="email" />
        <FormInput label="Password" type="password" placeholder="········" value={password} onChange={setPassword} autoComplete="current-password" />
        <button className="login-submit">Enter Menuverse</button>
        <div className="login-links">
          <a className="login-link">Forgot password</a>
          <a className="login-link">Create account</a>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════
   THEME CARDS
   ═══════════════════════════════════════ */

const THEME_CARDS: ThemeCardData[] = [
  { id: 'noir', emoji: '🥩', name: 'NOIR', tag: 'Luxury Dining', cls: 'tc-noir' },
  { id: 'paper', emoji: '☕', name: 'PAPER', tag: 'Vintage Café', cls: 'tc-paper' },
  { id: 'neon', emoji: '🍸', name: 'NEON', tag: 'Night Bar', cls: 'tc-neon' },
  { id: 'kaze', emoji: '🍵', name: 'KAZE', tag: 'Japanese Minimal', cls: 'tc-kaze' },
  { id: 'ember', emoji: '🔥', name: 'EMBER', tag: 'Steakhouse', cls: 'tc-ember' },
];

const ThemeCard: React.FC<ThemeCardComponentProps> = ({ card, onClick }) => (
  <div className={`theme-card ${card.cls}`} onClick={() => onClick(card.id)}>
    <div className="theme-card-preview">{card.emoji}</div>
    <div className="theme-card-label">
      <div className="theme-card-name">{card.name}</div>
      <div className="theme-card-tag">{card.tag}</div>
    </div>
  </div>
);

/* ═══════════════════════════════════════
   GATE SCREEN
   ═══════════════════════════════════════ */

const GateScreen: React.FC<GateScreenProps> = ({ onSelect, previewTheme, onPreviewClear }) => (
  <>
    <div className="gate-title" id="gateTitle">
      <h1>Choose Your World</h1>
      <p>Select a theme to enter the Menuverse. Each world offers a different experience.</p>
    </div>
    <div className="theme-grid" id="themeGrid" onMouseLeave={onPreviewClear}>
      {THEME_CARDS.map((card) => (
        <div
          key={card.id}
          onMouseEnter={() => previewTheme(card.id)}
        >
          <ThemeCard card={card} onClick={onSelect} />
        </div>
      ))}
    </div>
  </>
);

/* ═══════════════════════════════════════
   AUTH LAYOUT — ROOT COMPONENT
   ═══════════════════════════════════════ */

const AuthLayout: React.FC = () => {
  const [activeTheme, setActiveTheme] = useState<ThemeId | null>(null);
  const [previewId, setPreviewId] = useState<ThemeId | null>(null);

  const displayThemeId: ThemeId = activeTheme ?? previewId ?? 'noir';
  const t: ThemeDefinition = THEMES[displayThemeId];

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
    if (!activeTheme) {
      setPreviewId(id);
    }
  }, [activeTheme]);

  const handlePreviewClear = useCallback((): void => {
    if (!activeTheme) {
      setPreviewId(null);
    }
  }, [activeTheme]);

  return (
    <>
      {/* Background */}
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

      {/* Nav */}
      <nav className="nav">
        <a className="nav-brand">Menu</a>
        <div className="nav-links">
          <a className="nav-link primary">Sign In</a>
          <a className="nav-link">Subscription</a>
        </div>
      </nav>

      {/* Main */}
      <main className="main-stage" id="mainStage">
        {activeTheme ? (
          <LoginScreen theme={THEMES[activeTheme]} onBack={handleBack} />
        ) : (
          <GateScreen
            onSelect={handleSelect}
            previewTheme={handlePreview}
            onPreviewClear={handlePreviewClear}
          />
        )}
      </main>

      {/* Styles */}
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        :root{
          --t-bg:#08080c;--t-text:#e8e4f0;--t-muted:rgba(255,255,255,.3);--t-accent:#c9a84c;
          --t-input-bg:rgba(255,255,255,.04);--t-input-border:rgba(255,255,255,.08);
          --t-focus-border:rgba(200,160,100,.35);--t-focus-glow:rgba(200,160,100,.08);
          --t-btn-bg:#fff;--t-btn-color:#08080c;--t-btn-hover:rgba(200,160,100,.9);
          --t-btn-shadow:rgba(200,160,100,.2);
        }
        html{scroll-behavior:smooth;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
        body{font-family:'Inter',sans-serif;color:var(--t-text);background:var(--t-bg);overflow-x:hidden;min-height:100vh;transition:background .8s cubic-bezier(.22,1,.36,1),color .8s;margin:0;padding:0}
        .bg-layer{position:fixed;inset:0;pointer-events:none;z-index:0;transition:all .8s cubic-bezier(.22,1,.36,1)}
        .bg-orb{position:absolute;border-radius:50%;pointer-events:none;transition:all .8s cubic-bezier(.22,1,.36,1)}
        .bg-orb:nth-child(1){width:600px;height:600px;top:-250px;left:-180px;background:var(--o1,rgba(200,160,100,.08));filter:blur(130px);opacity:.14}
        .bg-orb:nth-child(2){width:480px;height:480px;bottom:-200px;right:-140px;background:var(--o2,rgba(140,120,200,.06));filter:blur(110px);opacity:.1}
        .bg-orb:nth-child(3){width:340px;height:340px;top:45%;left:50%;background:var(--o3,rgba(0,200,220,.05));filter:blur(80px);opacity:.07}
        .bg-grain{position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.016;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.5' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");}
        .stars{position:fixed;inset:0;pointer-events:none;z-index:0}
        .star{position:absolute;width:1.5px;height:1.5px;border-radius:50%;background:rgba(255,255,255,.25);animation:starTwinkle 5s ease-in-out infinite}
        .star:nth-child(1){top:10%;left:15%;animation-delay:0s}.star:nth-child(2){top:22%;left:76%;animation-delay:-1.5s;width:2px;height:2px}
        .star:nth-child(3){top:48%;left:6%;animation-delay:-3s}.star:nth-child(4){top:62%;left:84%;animation-delay:-4s;width:2px;height:2px}
        .star:nth-child(5){top:78%;left:28%;animation-delay:-2s}.star:nth-child(6){top:6%;left:52%;animation-delay:-3.5s;width:1px;height:1px}
        @keyframes starTwinkle{0%,100%{opacity:.1}50%{opacity:.45}}
        .nav{position:fixed;top:0;left:0;right:0;z-index:100;padding:20px 32px;display:flex;align-items:center;justify-content:space-between;mix-blend-mode:difference}
        .nav-brand{font-family:'Cormorant Garamond',serif;font-size:22px;color:#fff;font-weight:400;letter-spacing:-.3px;text-decoration:none;cursor:pointer}
        .nav-links{display:flex;align-items:center;gap:28px}
        .nav-link{font-size:12.5px;font-weight:400;color:rgba(255,255,255,.6);text-decoration:none;letter-spacing:.03em;transition:color .3s}
        .nav-link:hover{color:#fff}.nav-link.primary{color:#fff;font-weight:500}
        @media(max-width:640px){.nav{padding:16px 18px}.nav-link{font-size:11px;gap:16px}}
        .main-stage{position:relative;z-index:2;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:100px 24px 60px;transition:all .5s}
        .gate-title{text-align:center;margin-bottom:48px;transition:all .5s}
        .gate-title h1{font-family:'Cormorant Garamond',serif;font-size:clamp(28px,4.5vw,48px);font-weight:300;color:#fff;letter-spacing:-.5px;margin-bottom:8px}
        .gate-title p{font-size:14px;color:rgba(255,255,255,.28);max-width:360px;margin:0 auto;line-height:1.6}
        .gate-title.fading{opacity:0;transform:translateY(-12px);pointer-events:none}
        .theme-grid{display:flex;gap:20px;flex-wrap:wrap;justify-content:center;max-width:900px;transition:all .5s}
        .theme-grid.collapsing{opacity:0;transform:translateY(20px);pointer-events:none;max-height:0;overflow:hidden;margin:0}
        .theme-card{width:150px;cursor:pointer;border-radius:18px;overflow:hidden;border:1px solid rgba(255,255,255,.06);transition:all .45s cubic-bezier(.22,1,.36,1);position:relative}
        .theme-card:hover{transform:translateY(-8px);box-shadow:0 24px 60px rgba(0,0,0,.5)}
        .theme-card-preview{height:160px;display:flex;align-items:center;justify-content:center;font-size:42px;position:relative;overflow:hidden;transition:all .45s}
        .theme-card:hover .theme-card-preview{font-size:50px}
        .theme-card-label{padding:12px 14px;text-align:center;backdrop-filter:blur(8px)}
        .theme-card-name{font-family:'Cormorant Garamond',serif;font-size:15px;font-weight:400;line-height:1.1;transition:color .3s}
        .theme-card-tag{font-size:9px;text-transform:uppercase;letter-spacing:.1em;margin-top:2px}
        .tc-noir .theme-card-preview{background:linear-gradient(155deg,#0f0b08,#1a120a);color:rgba(201,168,76,.5)}
        .tc-noir .theme-card-preview::before{content:'';position:absolute;top:8px;left:8px;right:8px;height:1px;background:linear-gradient(90deg,transparent,rgba(201,168,76,.2),transparent)}
        .tc-noir .theme-card-label{background:rgba(10,8,6,.85)}.tc-noir .theme-card-name{color:#fff}.tc-noir .theme-card-tag{color:rgba(201,168,76,.6)}
        .tc-noir:hover{border-color:rgba(201,168,76,.25);box-shadow:0 24px 60px rgba(0,0,0,.5),0 0 40px rgba(201,168,76,.08)}
        .tc-paper .theme-card-preview{background:linear-gradient(155deg,#f7f3ea,#efe9dc);color:rgba(139,26,26,.3)}
        .tc-paper .theme-card-preview::after{content:'';position:absolute;top:6px;left:6px;right:6px;bottom:6px;border:1px solid rgba(139,26,26,.06)}
        .tc-paper .theme-card-label{background:rgba(250,245,238,.9)}.tc-paper .theme-card-name{color:#8b1a1a}.tc-paper .theme-card-tag{color:rgba(139,26,26,.4)}
        .tc-paper:hover{border-color:rgba(139,26,26,.15);box-shadow:0 24px 60px rgba(0,0,0,.15),0 0 40px rgba(139,26,26,.04)}
        .tc-neon .theme-card-preview{background:linear-gradient(155deg,#060610,#0a0a20);color:rgba(0,240,255,.35)}
        .tc-neon .theme-card-preview::before{content:'';position:absolute;bottom:0;left:0;right:0;height:30%;background:linear-gradient(0deg,rgba(0,240,255,.04),transparent)}
        .tc-neon .theme-card-label{background:rgba(8,8,24,.85)}.tc-neon .theme-card-name{color:#fff}.tc-neon .theme-card-tag{color:rgba(0,240,255,.5)}
        .tc-neon:hover{border-color:rgba(0,240,255,.2);box-shadow:0 24px 60px rgba(0,0,0,.5),0 0 40px rgba(0,240,255,.06)}
        .tc-kaze .theme-card-preview{background:linear-gradient(155deg,#f9f8f6,#e8e5e0);color:rgba(44,44,44,.22)}
        .tc-kaze .theme-card-label{background:rgba(250,249,247,.9)}.tc-kaze .theme-card-name{color:#2c2c2c}.tc-kaze .theme-card-tag{color:rgba(44,44,44,.35)}
        .tc-kaze:hover{border-color:rgba(0,0,0,.08);box-shadow:0 24px 60px rgba(0,0,0,.08),0 0 40px rgba(0,0,0,.03)}
        .tc-ember .theme-card-preview{background:linear-gradient(155deg,#1a0a04,#0d0502);color:rgba(220,100,40,.35)}
        .tc-ember .theme-card-preview::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 70%,rgba(220,100,40,.08),transparent 60%)}
        .tc-ember .theme-card-label{background:rgba(16,8,4,.85)}.tc-ember .theme-card-name{color:#fff}.tc-ember .theme-card-tag{color:rgba(220,100,40,.5)}
        .tc-ember:hover{border-color:rgba(220,100,40,.2);box-shadow:0 24px 60px rgba(0,0,0,.5),0 0 40px rgba(220,100,40,.06)}
        @media(max-width:640px){.theme-card{width:120px}.theme-card-preview{height:130px;font-size:32px}.theme-card:hover .theme-card-preview{font-size:38px}.theme-grid{gap:12px}.gate-title{margin-bottom:32px}}
        .login-panel{display:none;flex-direction:column;align-items:center;gap:0;width:100%;max-width:380px;animation:panelIn .5s cubic-bezier(.22,1,.36,1) both}
        .login-panel.active{display:flex}
        @keyframes panelIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        .login-back{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--t-muted);cursor:pointer;background:none;border:none;font-family:'Inter',sans-serif;margin-bottom:32px;transition:color .3s;letter-spacing:.02em}
        .login-back:hover{color:var(--t-accent)}.login-back::before{content:'←'}
        .login-world-name{font-family:'Cormorant Garamond',serif;font-size:30px;font-weight:300;margin-bottom:6px;transition:color .5s}
        .login-form{width:100%;display:flex;flex-direction:column;gap:14px}
        .login-label{font-size:10px;text-transform:uppercase;letter-spacing:.14em;color:var(--t-muted);font-weight:500}
        .login-input{width:100%;padding:15px 18px;background:var(--t-input-bg);border:1px solid var(--t-input-border);border-radius:14px;color:var(--t-text);font-size:15px;font-family:'Inter',sans-serif;outline:none;transition:all .35s cubic-bezier(.22,1,.36,1)}
        .login-input:focus{border-color:var(--t-focus-border);background:rgba(255,255,255,.06);box-shadow:0 0 30px var(--t-focus-glow)}
        .login-input::placeholder{color:rgba(255,255,255,.12)}
        .login-submit{width:100%;padding:15px;background:var(--t-btn-bg);color:var(--t-btn-color);border:none;border-radius:14px;font-size:14px;font-weight:600;cursor:pointer;font-family:'Inter',sans-serif;letter-spacing:.02em;transition:all .3s cubic-bezier(.22,1,.36,1);margin-top:4px}
        .login-submit:hover{background:var(--t-btn-hover);transform:translateY(-2px);box-shadow:0 12px 32px var(--t-btn-shadow)}
        .login-submit:active{transform:scale(.98)}
        .login-links{display:flex;justify-content:space-between;align-items:center;margin-top:2px}
        .login-link{font-size:11.5px;color:var(--t-muted);text-decoration:none;transition:color .3s;letter-spacing:.02em}
        .login-link:hover{color:var(--t-text)}
        @media(max-width:640px){.main-stage{padding:90px 16px 48px}.login-panel{max-width:100%}}
        @media(max-height:700px){.main-stage{padding:80px 24px 32px}.gate-title{margin-bottom:24px}.theme-card-preview{height:120px}}
      `}</style>
    </>
  );
};

export default AuthLayout;
