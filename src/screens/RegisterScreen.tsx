import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';
import Toast, { type ToastData } from '../components/Toast';
import { EyeIcon, EyeOffIcon } from '../components/Icons';
import { register } from '../api/authService';
import { describeError } from '../api/errors';
import type { RegisterRequest } from '../types/registerRequest.interface';
import avion from '../assets/images/avion.png';

type Field = 'name' | 'email' | 'password';

export default function RegisterScreen() {
  const navigate = useNavigate();
  const [form, setForm] = useState<RegisterRequest>({ name: '', email: '', password: '', isPremiumUser: 'false' });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState<ToastData>(null);

  const update = (field: Field, value: string) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }));
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!form.name.trim()) e.name = 'El nombre es requerido';
    if (!form.email.trim()) e.email = 'El email es requerido';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'El email no es válido';
    if (!form.password.trim()) e.password = 'La contraseña es requerida';
    else if (form.password.length < 8) e.password = 'La contraseña debe tener al menos 8 caracteres';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await register(form);
      navigate('/login', { replace: true, state: { registered: true } });
    } catch (error) {
      setToast({
        title: 'Error',
        message: describeError(
          error,
          {
            400: 'Por favor verifica que todos los campos estén completos y sean correctos.',
            409: 'Ya existe una cuenta con este email. Intenta iniciar sesión o usa otro email.',
            422: 'Faltan campos requeridos o los datos no son válidos.',
          },
          'Error al registrar. Intenta de nuevo.',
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
        <h1 className="auth__title">Crear Cuenta</h1>
        <p className="auth__subtitle">Regístrate para comenzar a aprender</p>

        <label className="field">
          <span className={errors.name ? 'field__error' : 'field__label'}>{errors.name || 'Nombre'}</span>
          <input className={`input${errors.name ? ' input--error' : ''}`} autoComplete="name" placeholder="Tu nombre" value={form.name} onChange={e => update('name', e.target.value)} />
        </label>

        <label className="field">
          <span className={errors.email ? 'field__error' : 'field__label'}>{errors.email || 'Email'}</span>
          <input className={`input${errors.email ? ' input--error' : ''}`} type="email" autoComplete="email" placeholder="Ejemplo@email.com" value={form.email} onChange={e => update('email', e.target.value)} />
        </label>

        <label className="field">
          <span className={errors.password ? 'field__error' : 'field__label'}>{errors.password || 'Contraseña'}</span>
          <div className={`input input--with-icon${errors.password ? ' input--error' : ''}`}>
            <input type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Mínimo 8 caracteres" value={form.password} onChange={e => update('password', e.target.value)} />
            <button type="button" className="icon-button" aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'} onClick={() => setShowPassword(s => !s)}>
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
        </label>

        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? 'Registrando...' : 'Registrarse'}
        </button>
        <p className="auth__link">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </form>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </Screen>
  );
}
