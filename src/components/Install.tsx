import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useInstallPrompt } from '../lib/install';
import { IconDownload, IconX } from './Icons';

type Platform = 'ios' | 'android' | 'mac-safari' | 'desktop';

function detect(): Platform {
  const ua = navigator.userAgent;
  const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  if (/iPad|iPhone|iPod/.test(ua) || iPadOS) return 'ios';
  if (/Android/.test(ua)) return 'android';
  if (/Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Chromium|Edg/.test(ua)) return 'mac-safari';
  return 'desktop';
}

const STEPS: Record<Platform, { title: string; steps: ReactNode[] }> = {
  ios: {
    title: 'En iPhone o iPad',
    steps: [
      <>Abre esta página en <b>Safari</b>.</>,
      <>Toca <b>Compartir</b> (el cuadro con la flecha hacia arriba).</>,
      <>Elige <b>Agregar a inicio</b> y confirma con <b>Agregar</b>.</>,
    ],
  },
  android: {
    title: 'En Android',
    steps: [
      <>Abre esta página en <b>Chrome</b>.</>,
      <>Toca el menú <b>⋮</b> de arriba a la derecha.</>,
      <>Elige <b>Instalar app</b> (o <b>Agregar a pantalla principal</b>).</>,
    ],
  },
  'mac-safari': {
    title: 'En Mac con Safari',
    steps: [
      <>En la barra de menús, abre <b>Archivo</b>.</>,
      <>Elige <b>Agregar al Dock</b> y confirma.</>,
    ],
  },
  desktop: {
    title: 'En la computadora',
    steps: [
      <>Abre esta página en <b>Chrome</b> o <b>Edge</b>.</>,
      <>Haz clic en el ícono de <b>instalar</b> al final de la barra de direcciones.</>,
      <>Confirma con <b>Instalar</b>.</>,
    ],
  },
};

const isStandalone = () =>
  matchMedia('(display-mode: standalone)').matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;

/** ¿La app ya corre instalada? Entonces no tiene sentido ofrecer descargarla. */
export function useInstalled(): boolean {
  const [installed, setInstalled] = useState(isStandalone);
  useEffect(() => {
    const mq = matchMedia('(display-mode: standalone)');
    const on = () => setInstalled(isStandalone());
    mq.addEventListener('change', on);
    window.addEventListener('appinstalled', on);
    return () => {
      mq.removeEventListener('change', on);
      window.removeEventListener('appinstalled', on);
    };
  }, []);
  return installed;
}

/**
 * Botón «Descargar app»: abre el diálogo nativo de instalación cuando el navegador lo
 * ofrece (Chrome, Edge, Android) y, si no, una hoja con los pasos para cada plataforma.
 */
export function InstallButton({
  className = 'btn btn-primary',
  children = 'Descargar app',
  icon = true,
}: {
  className?: string;
  children?: ReactNode;
  icon?: boolean;
}) {
  const installed = useInstalled();
  const { canInstall, install } = useInstallPrompt();
  const dialog = useRef<HTMLDialogElement>(null);
  const [platform] = useState(detect);
  const info = STEPS[platform];

  const onClick = () => {
    if (canInstall) void install();
    else dialog.current?.showModal();
  };

  // Dentro de la app instalada no tiene sentido ofrecer descargarla.
  if (installed) return null;

  return (
    <>
      <button type="button" className={className} onClick={onClick}>
        {icon && <IconDownload />}
        {children}
      </button>
      <dialog
        ref={dialog}
        className="install-sheet"
        aria-labelledby="install-title"
        onClick={e => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div className="install-body">
          <button type="button" className="install-close" onClick={() => dialog.current?.close()} aria-label="Cerrar">
            <IconX />
          </button>
          <img src={`${import.meta.env.BASE_URL}brand/phonexa-apple.svg`} alt="" className="install-icon" />
          <h2 id="install-title">Descarga Phonexa</h2>
          <p className="small">Gratis, ocupa alrededor de 1 MB y funciona sin conexión.</p>
          <p className="install-where">{info.title}</p>
          <ol className="install-steps">
            {info.steps.map((s, i) => (
              <li key={i}>
                <span className="n">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <button type="button" className="btn btn-primary btn-block" onClick={() => dialog.current?.close()}>
            Entendido
          </button>
        </div>
      </dialog>
    </>
  );
}
