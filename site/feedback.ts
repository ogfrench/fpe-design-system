import { createToastManager } from '@/components/ui/toast';

export const toasts = createToastManager();

export const announce = (message: string) => {
  toasts.close('fpe');
  toasts.add({ id: 'fpe', description: message, timeout: 2400 });
};

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
