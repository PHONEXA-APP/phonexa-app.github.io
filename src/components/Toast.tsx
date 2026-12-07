import { useEffect } from 'react';

export type ToastData = { title: string; message: string; kind?: 'error' | 'success' } | null;

export default function Toast({ toast, onClose }: { toast: ToastData; onClose: () => void }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 4500);
    return () => clearTimeout(t);
  }, [toast, onClose]);
  if (!toast) return null;
  return (
    <div role="alert" className={`toast toast--${toast.kind ?? 'error'}`} onClick={onClose}>
      <strong>{toast.title}</strong>
      <span>{toast.message}</span>
    </div>
  );
}
