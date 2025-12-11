// src/components/Toast.tsx

import type { ToastItem } from "../toast/toastTypes";

export function Toast({ toast }: { toast: ToastItem }) {
    return (
        <div className={`toast toast-${toast.type}`} role="alert">
            {toast.message}
        </div>
    );
}
