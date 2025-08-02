import { createContext } from 'react';

import { type ToastType } from '../../types/toast.ts';

type ToastContextType = {
  showToast: (
    message: string,
    options?: {
      duration?: number;
      type?: ToastType;
      closable?: boolean;
    },
  ) => void;
};

export const ToastContext = createContext<ToastContextType | null>(null);
