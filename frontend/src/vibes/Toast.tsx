/**
 * Reusable Toast component
 */

import React from "react";
import { COLORS } from "../constants/colors";

export interface ToastItem {
  id: number;
  message: string;
  variant: "error" | "success";
}

interface ToastProps {
  toast: ToastItem;
  onDismiss: (id: number) => void;
}

function Toast({ toast, onDismiss }: ToastProps) {
  const isError = toast.variant === "error";

  const toastStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    padding: "0.75rem 1rem",
    borderRadius: "0.5rem",
    backgroundColor: isError ? COLORS.red.re02 : COLORS.green.gr02,
    color: isError ? COLORS.red.re10 : COLORS.green.gr10,
    border: `1px solid ${isError ? COLORS.red.re04 : COLORS.green.gr04}`,
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
    minWidth: "280px",
    maxWidth: "420px",
  };

  const messageStyle: React.CSSProperties = {
    flex: 1,
    fontSize: "0.9rem",
    fontWeight: 500,
  };

  const closeButtonStyle: React.CSSProperties = {
    background: "none",
    border: "none",
    fontSize: "1.25rem",
    lineHeight: 1,
    cursor: "pointer",
    color: "inherit",
    padding: "0.25rem",
    borderRadius: "0.25rem",
  };

  return (
    <div
      style={toastStyle}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
    >
      <span style={messageStyle}>{toast.message}</span>
      <button
        style={closeButtonStyle}
        className="toast-close-btn"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}

interface ToastStackProps {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}

export function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  const stackStyle: React.CSSProperties = {
    position: "fixed",
    top: "1.5rem",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.75rem",
    zIndex: 2000,
  };

  return (
    <div style={stackStyle}>
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
