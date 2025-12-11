// src/toast/toastTypes.ts

export const TOAST_TYPES = ["success", "error", "info"] as const;
export type ToastType = (typeof TOAST_TYPES)[number];

export interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}
