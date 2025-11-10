// toast-context.tsx
import React, { createContext, useContext, useState } from "react";

// 👇 Define what a single Toast looks like
type Toast = {
  id: number;                          // unique id for each toast
  message: string;                     // text to show inside toast
  type?: "success" | "error" | "info" | "warning"; // optional type (decides color)
};

// 👇 Define what our context (global state) will provide
type ToastContextType = {
  toasts: Toast[];                     // list of all active toasts
  addToast: (message: string, type?: Toast["type"]) => void; // function to add new toast
  removeToast: (id: number) => void;   // function to remove a toast by id
};

// 👇 Create the actual context
// It starts as "undefined" until provided by ToastProvider
const ToastContext = createContext<ToastContextType | undefined>(undefined);

// 👇 Provider component, wraps the whole app
export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  // 👇 State that holds all toasts
  const [toasts, setToasts] = useState<Toast[]>([]);

  // 👇 Function to add a toast
  const addToast = (message: string, type: Toast["type"] = "info") => {
    const id = Date.now(); // unique id based on timestamp
    // add new toast into state
    setToasts((prev) => [...prev, { id, message, type }]);

    // auto-remove this toast after 3 seconds
    setTimeout(() => removeToast(id), 3000);
  };

  // 👇 Function to remove a toast
  const removeToast = (id: number) => {
    // filter out the toast with this id
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    // 👇 Provide "toasts, addToast, removeToast" to all children
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}

      {/* 👇 Toast Container: renders all active toasts */}
      <div className="fixed top-4 right-4 space-y-2 z-50">
        {toasts.map((toast) => (
          <div
            key={toast.id} // each toast must have a unique key
            className={`px-4 py-2 rounded-lg shadow-md text-white animate-slide-in
              ${toast.type === "success" ? "bg-green-600" : ""}
              ${toast.type === "error" ? "bg-red-600" : ""}
              ${toast.type === "warning" ? "bg-yellow-600" : ""}
              ${toast.type === "info" ? "bg-blue-600" : ""}`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

// 👇 Hook to use the Toast system inside components
export const useToast = () => {
  const context = useContext(ToastContext);
  return context; // gives access to addToast, removeToast, toasts
};
