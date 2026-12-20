import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

/**
 * Replacement for Swing's JOptionPane.showMessageDialog().
 *   const { alert } = useDialog();
 *   await alert('Rs. 500 Deposited Successfully');   // resolves when the user presses OK
 */
const DialogContext = createContext(null);

export function DialogProvider({ children }) {
  const [message, setMessage] = useState(null);
  const resolver = useRef(null);

  const close = useCallback(() => {
    setMessage(null);
    const resolve = resolver.current;
    resolver.current = null;
    if (resolve) resolve();
  }, []);

  const alert = useCallback((text) => {
    if (resolver.current) resolver.current(); // a dialog was already open
    return new Promise((resolve) => {
      resolver.current = resolve;
      setMessage(String(text));
    });
  }, []);

  useEffect(() => {
    if (message === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [message, close]);

  return (
    <DialogContext.Provider value={{ alert }}>
      {children}
      {message !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
          role="alertdialog"
          aria-modal="true"
          aria-describedby="dialog-message"
        >
          <div className="w-full max-w-sm border border-gray-500 bg-white shadow-2xl">
            <div className="border-b border-gray-400 bg-gray-200 px-3 py-1.5 text-sm font-bold">Message</div>
            <div className="flex items-start gap-4 px-5 py-6">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white"
              >
                i
              </span>
              <p id="dialog-message" className="whitespace-pre-line break-words pt-1 text-sm">
                {message}
              </p>
            </div>
            <div className="flex justify-center pb-5">
              <button
                autoFocus
                onClick={close}
                className="h-8 min-w-[88px] border border-gray-500 bg-gray-100 px-6 text-sm hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </DialogContext.Provider>
  );
}

export function useDialog() {
  const ctx = useContext(DialogContext);
  if (!ctx) throw new Error('useDialog must be used inside <DialogProvider>');
  return ctx;
}
