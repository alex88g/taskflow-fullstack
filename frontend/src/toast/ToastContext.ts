// src/toast/ToastContext.ts

import { createContext } from "react";
import type { ToastType } from "./toastTypes";

export interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

export const ToastContext = createContext<ToastContextType | null>(null);
