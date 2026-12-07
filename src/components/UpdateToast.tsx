import { useEffect } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';

/** Avisa cuando la app quedó lista para usarse sin conexión o hay una versión nueva. */
export function UpdateToast() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  // El aviso «listo offline» es informativo: se oculta solo.
  useEffect(() => {
    if (!offlineReady || needRefresh) return;
    const t = window.setTimeout(() => setOfflineReady(false), 5000);
    return () => window.clearTimeout(t);
  }, [offlineReady, needRefresh, setOfflineReady]);

  if (!offlineReady && !needRefresh) return null;

  const close = () => {
    setOfflineReady(false);
    setNeedRefresh(false);
  };

  return (
    <div className="toast" role="status">
      <p>{needRefresh ? 'Hay una versión nueva de Phonexa.' : 'Listo: Phonexa ya funciona sin conexión.'}</p>
      {needRefresh && (
        <button type="button" className="btn btn-white" onClick={() => updateServiceWorker(true)}>
          Actualizar
        </button>
      )}
      <button type="button" className="btn btn-ghost" onClick={close}>
        {needRefresh ? 'Luego' : 'Ok'}
      </button>
    </div>
  );
}
