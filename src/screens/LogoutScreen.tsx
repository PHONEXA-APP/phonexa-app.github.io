import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';
import HeaderUno from '../components/HeaderUno';
import { useAuth } from '../context/AuthContext';

export default function LogoutScreen() {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const [confirming, setConfirming] = useState(false);

  return (
    <Screen className="with-tabbar">
      <HeaderUno />
      <main className="content content--center">
        <h1 className="logout__title">¿Deseas cerrar sesión?</h1>
        <p className="logout__text">Si sales, necesitarás iniciar sesión nuevamente para acceder a tu cuenta.</p>
        <div className="row">
          <button className="btn btn--ghost" onClick={() => navigate('/')}>Cancelar</button>
          <button className="btn btn--danger" onClick={() => setConfirming(true)}>Salir</button>
        </div>
      </main>

      {confirming && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="logout-dialog">
          <div className="modal__card">
            <h2 id="logout-dialog">Cerrar sesión</h2>
            <p>¿Estás seguro de que deseas salir de tu cuenta?</p>
            <div className="row">
              <button className="btn btn--ghost-dark" onClick={() => setConfirming(false)} autoFocus>Cancelar</button>
              <button className="btn btn--danger" onClick={() => signOut()}>Salir</button>
            </div>
          </div>
        </div>
      )}
    </Screen>
  );
}
