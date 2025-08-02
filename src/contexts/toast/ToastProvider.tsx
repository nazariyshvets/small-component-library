import { useState, useCallback, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

import { ToastContext } from './ToastContext.ts';
import { type ToastType, type Toast } from '../../types/toast.ts';

const toastColors: Record<ToastType, string> = {
  default: 'bg-gray-800 text-white',
  success: 'bg-green-600 text-white',
  error: 'bg-red-600 text-white',
  info: 'bg-blue-600 text-white',
};

interface ToastProviderProps {
  children: ReactNode;
}

export const ToastProvider = ({ children }: ToastProviderProps) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback(
    (
      message: string,
      options: { duration?: number; type?: ToastType; closable?: boolean } = {},
    ) => {
      const id = crypto.randomUUID();
      const newToast: Toast = {
        id,
        message,
        type: options.type || 'default',
        duration: options.duration ?? 3000,
        closable: options.closable ?? false,
      };
      setToasts((prev) => [...prev, newToast]);

      if (!newToast.closable) {
        setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id));
        }, newToast.duration);
      }
    },
    [],
  );

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div className='fixed right-4 bottom-4 z-50 space-y-2'>
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.3 }}
              className={`flex items-center justify-between gap-2 rounded-md px-4 py-3 shadow-md ${toastColors[toast.type!]}`}
            >
              <span>{toast.message}</span>
              {toast.closable && (
                <button
                  className='text-white/80 hover:text-white'
                  onClick={() => removeToast(toast.id)}
                >
                  <X size={16} />
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};
