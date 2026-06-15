import React from 'react';
import { useForm } from '@inertiajs/react';
import type { ThemeDefinition, ThemeId } from '../types/theme';
import FormInput from './FormInput';

export interface LoginScreenProps {
  theme: ThemeDefinition;
  themeId: ThemeId;
  onBack: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ theme, themeId, onBack }) => {
  const { data, setData, post, processing } = useForm({
    email: '',
    password: '',
    theme: themeId,
  });

  const submit = (): void => {
    if (!data.email.trim() || !data.password.trim()) return;
    post('/login');
  };

  return (
    <div className="login-panel active">
      <button className="login-back" onClick={onBack}>
        Back to worlds
      </button>
      <div className="login-world-name">{theme.name}</div>
      <div className="login-form">
        <FormInput
          label="Email" type="email" placeholder="you@example.com"
          value={data.email} onChange={(v) => setData('email', v)} autoComplete="email"
        />
        <FormInput
          label="Password" type="password" placeholder="········"
          value={data.password} onChange={(v) => setData('password', v)} autoComplete="current-password"
        />
        <button className="login-submit" onClick={submit} disabled={processing} type="button">
          {processing ? 'Entering…' : 'Enter Menuverse'}
        </button>
        <div className="login-links">
          <a className="login-link" href="/forgot-password">Forgot password</a>
          <a className="login-link" href="/register">Create account</a>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
