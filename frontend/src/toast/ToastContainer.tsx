// src/toast/ToastContainer.tsx

import { Toast } from "../components/Toast";
import type { ToastItem } from "./toastTypes";

export function ToastContainer({ toasts }: { toasts: ToastItem[] }) {
  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} />
      ))}
    </div>
  );
}

