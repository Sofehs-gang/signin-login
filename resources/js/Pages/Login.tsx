import React, { useState, useEffect, useCallback } from 'react';
import { Head, useForm } from '@inertiajs/react';
import Background from '../Components/Background';
import Navbar from '../Components/Navbar';
import Crystal from '../Components/Crystal';
import InputField from '../Components/InputField';
import { useCrystalAnimation } from '../hooks/useCrystalAnimation';

type FocusState = '' | 'email-focused' | 'password-focused' | 'form-valid';

const Login: React.FC = () => {
  const [focusState, setFocusState] = useState<FocusState>('');
  const { triggerSubmit } = useCrystalAnimation();

  // Inertia form state (talks to Laravel)
  const { data, setData, post, processing } = useForm({
    email: '',
    password: '',
  });

  // Form validity → drives the crystal glow
  const updateValid = useCallback((): void => {
    if (data.email.trim() && data.password.trim()) {
      setFocusState('form-valid');
    }
  }, [data.email, data.password]);

  useEffect((): void => {
    if (focusState === 'form-valid' && (!data.email.trim() || !data.password.trim())) {
      setFocusState('');
    }
  }, [data.email, data.password, focusState]);

  const handleSubmit = useCallback((): void => {
    if (!data.email.trim() || !data.password.trim()) return;
    triggerSubmit();
    post('/login');
  }, [data.email, data.password, post, triggerSubmit]);

  const stageClass: string = `main-stage${focusState ? ` ${focusState}` : ''}`;

  return (
    <>
      <Head title="Welcome Back" />
      <Background />
      <Navbar />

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
            value={data.email}
            onChange={(v: string): void => setData('email', v)}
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
            value={data.password}
            onChange={(v: string): void => setData('password', v)}
            onFocus={(): void => setFocusState('password-focused')}
            onBlur={(): void => {
              setFocusState((prev: FocusState): FocusState =>
                prev === 'password-focused' ? '' : prev);
              updateValid();
            }}
            autoComplete="current-password"
          />
          <button
            className="form-submit"
            onClick={handleSubmit}
            type="button"
            disabled={processing}
          >
            {processing ? 'Signing in…' : 'Continue'}
          </button>
          <div className="form-links">
            <a className="form-link" href="/register">Create account</a>
            <a className="form-link" href="/forgot-password">Forgot password</a>
          </div>
        </div>
      </main>
    </>
  );
};

export default Login;
