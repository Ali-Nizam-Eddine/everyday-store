import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState("");
  const timeoutRef = useRef(null);

  const showToast = useCallback((message) => {
    window.clearTimeout(timeoutRef.current);
    setToast(message);
    timeoutRef.current = window.setTimeout(() => setToast(""), 2400);
  }, []);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && (
        <div className="toast" role="status">
          <span className="toast-icon"><Check size={16} /></span>
          {toast}
          <button
            className="toast-close"
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setToast("")}
          >
            <X size={16} />
          </button>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
