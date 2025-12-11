// src/toast/ToastProvider.tsx

import { useState } from "react";
import { ToastContainer } from "./ToastContainer";
import { ToastContext } from "./ToastContext";
import type { ToastItem, ToastType } from "./toastTypes";

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  function showToast(message: string, type: ToastType = "info") {
    const id =
      globalThis.crypto?.randomUUID?.() ??
      Math.random().toString(36).slice(2);

    const toast: ToastItem = { id, message, type };

    setToasts((prev) => [...prev.slice(-4), toast]);

    const timer = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);

    return () => clearTimeout(timer);
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer toasts={toasts} />
    </ToastContext.Provider>
  );
}
