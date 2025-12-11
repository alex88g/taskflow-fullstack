// src/toast/useToast.ts

import { useContext } from "react";
import type { ToastContextType } from "./ToastContext";
import { ToastContext } from "./ToastContext";

export function useToast(): ToastContextType {
  const ctx = useContext(ToastContext);

  if (!ctx) {
    throw new Error("useToast must be used inside <ToastProvider>");
  }

  return ctx;
}
