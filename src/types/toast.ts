export type ToastType = 'default' | 'success' | 'error' | 'info';

export type ToastConfig = {
  duration?: number;
  type?: ToastType;
  closable?: boolean;
};

export type Toast = ToastConfig & {
  id: string;
  message: string;
};
