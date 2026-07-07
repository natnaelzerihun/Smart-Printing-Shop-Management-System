/**
 * Toast notification provider using Radix UI.
 */

'use client';

import * as React from 'react';
import * as ToastPrimitives from '@radix-ui/react-toast';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const ToastProvider = ToastPrimitives.Provider;

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      'fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]',
      className,
    )}
    {...props}
  />
));
ToastViewport.displayName = ToastPrimitives.Viewport.displayName;

interface ToastContextValue {
  toast: (props: { title: string; description?: string; variant?: 'default' | 'destructive' | 'success' }) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function useToast() {
  const context = React.useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProviderWrapper');
  return context;
}

export function ToastProviderWrapper({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<
    Array<{ id: string; title: string; description?: string; variant?: string; open: boolean }>
  >([]);

  const toast = React.useCallback(
    ({ title, description, variant = 'default' }: { title: string; description?: string; variant?: string }) => {
      const id = Math.random().toString(36).slice(2);
      setToasts((prev) => [...prev, { id, title, description, variant, open: true }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 5000);
    },
    [],
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      <ToastProvider>
        {children}
        {toasts.map((t) => (
          <ToastPrimitives.Root
            key={t.id}
            open={t.open}
            onOpenChange={(open) => !open && setToasts((prev) => prev.filter((x) => x.id !== t.id))}
            className={cn(
              'group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-lg border p-4 shadow-lg transition-all animate-fade-in',
              t.variant === 'destructive' && 'border-danger/50 bg-danger/10 text-danger',
              t.variant === 'success' && 'border-success/50 bg-success/10 text-success',
              t.variant === 'default' && 'border-border bg-card text-foreground',
            )}
          >
            <div>
              <ToastPrimitives.Title className="text-sm font-semibold">{t.title}</ToastPrimitives.Title>
              {t.description && (
                <ToastPrimitives.Description className="text-sm opacity-80">{t.description}</ToastPrimitives.Description>
              )}
            </div>
            <ToastPrimitives.Close className="rounded-md p-1 opacity-70 hover:opacity-100">
              <X className="h-4 w-4" />
            </ToastPrimitives.Close>
          </ToastPrimitives.Root>
        ))}
        <ToastViewport />
      </ToastProvider>
    </ToastContext.Provider>
  );
}
