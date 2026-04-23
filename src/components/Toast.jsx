import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useToast } from '../hooks/useToast';

const icons = {
  success: <CheckCircle size={18} className="text-emerald-400 shrink-0" />,
  error:   <XCircle    size={18} className="text-red-400    shrink-0" />,
  warning: <AlertTriangle size={18} className="text-amber-400 shrink-0" />,
  info:    <Info       size={18} className="text-sky-400   shrink-0" />,
};

const borders = {
  success: 'border-emerald-500/30',
  error:   'border-red-500/30',
  warning: 'border-amber-500/30',
  info:    'border-sky-500/30',
};

function ToastItem({ toast, onRemove }) {
  return (
    <div
      className={`
        flex items-start gap-3 w-80 max-w-[calc(100vw-2rem)]
        bg-ink-card border ${borders[toast.type] ?? 'border-ink-border'}
        rounded-xl px-4 py-3.5 shadow-2xl backdrop-blur-sm
        ${toast.exiting ? 'animate-toast-out' : 'animate-toast-in'}
      `}
    >
      {icons[toast.type]}
      <div className="flex-1 min-w-0">
        {toast.title && (
          <p className="text-cream text-sm font-medium leading-snug">{toast.title}</p>
        )}
        {toast.message && (
          <p className="text-cream-dim text-xs mt-0.5 leading-snug">{toast.message}</p>
        )}
      </div>
      <button
        onClick={() => onRemove(toast.id)}
        className="text-cream-dim hover:text-cream transition-colors mt-0.5 shrink-0"
      >
        <X size={14} />
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (!toasts.length) return null;

  return (
    <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-2.5 pointer-events-none">
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto">
          <ToastItem toast={t} onRemove={removeToast} />
        </div>
      ))}
    </div>
  );
}
