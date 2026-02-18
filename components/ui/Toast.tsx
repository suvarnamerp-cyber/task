"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Toast = {
    id: number;
    content: ReactNode;
};

type ToastContextType = {
    show: (content: ReactNode) => number;
    dismiss: (id: number) => void;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);

let toastId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const show = (content: ReactNode) => {
        const id = toastId++;
        setToasts((prev) => [...prev, { id, content }]);
        return id;
    };

    const dismiss = (id: number) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ show, dismiss }}>
            {children}

            <div className="fixed top-4 right-4 flex flex-col gap-2 z-50">
                <AnimatePresence>
                    {toasts.map((toast) => (
                        <motion.div
                            key={toast.id}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 50 }}
                            className="bg-gray-900 text-white px-4 py-2 rounded-lg shadow-md border border-gray-700 min-w-[250px]"
                        >
                            {toast.content}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) throw new Error("useToast must be inside ToastProvider");
    return context;
}