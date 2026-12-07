import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import Screen from '../components/Screen';
import Toast, { type ToastData } from '../components/Toast';
import { EyeIcon, EyeOffIcon } from '../components/Icons';
import { useAuth } from '../context/AuthContext';
import { describeError } from '../api/errors';
import type { LoginRequest } from '../types/loginRequest.interface';
import avion from '../assets/images/avion.png';

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [form, setForm] = useState<LoginRequest>({ email: '', password: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof LoginRequest, string>>>({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState<ToastData>(null);

  const update = (field: keyof LoginRequest, value: string) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }));
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!form.email.trim()) e.email = 'El email es requerido';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'El email no es válido';
    if (!form.password.trim()) e.password = 'La contraseña es requerida';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await signIn(form);
    } catch (error) {
      setToast({
        title: 'Error',
        message: describeError(
          error,
          {
            401: 'El email o la contraseña son incorrectos. Verifica tus datos e intenta de nuevo.',
            400: 'Por favor verifica que el email y contraseña sean correctos.',
            404: 'No existe una cuenta con este email.',
          },
          'Error al iniciar sesión. Intenta de nuevo.',
        ),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen className="auth">
      <form className="auth__form slide-up" onSubmit={onSubmit} noValidate>
        <img src={avion} alt="" className="auth__logo pop-in" />
        <h1 className="auth__title">Iniciar Sesión</h1>
        <p className="auth__subtitle">Ingresa tus credenciales para continuar</p>

        <label className="field">
          <span className={errors.email ? 'field__error' : 'field__label'}>{errors.email || 'Email'}</span>
          <input
            className={`input${errors.email ? ' input--error' : ''}`}
            type="email"
            autoComplete="email"
            placeholder="Ejemplo@email.com"
            value={form.email}
            onChange={e => update('email', e.target.value)}
          />
        </label>

        <label className="field">
          <span className={errors.password ? 'field__error' : 'field__label'}>{errors.password || 'Contraseña'}</span>
          <div className={`input input--with-icon${errors.password ? ' input--error' : ''}`}>
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Ingresa tu contraseña"
              value={form.password}
              onChange={e => update('password', e.target.value)}
            />
            <button type="button" className="icon-button" aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'} onClick={() => setShowPassword(s => !s)}>
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
        </label>

        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
        </button>
        <p className="auth__link">
          ¿Aún no tienes cuenta? <Link to="/register">Regístrate</Link>
        </p>
      </form>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </Screen>
  );
}
