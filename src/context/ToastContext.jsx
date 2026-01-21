import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((message, type = 'success') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);

        // Auto remove after 3 seconds
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 3000);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div className="fixed top-4 right-4 z-[9999] space-y-2">
                {toasts.map(toast => (
                    <Toast key={toast.id} {...toast} onClose={() => removeToast(toast.id)} />
                ))}
            </div>
        </ToastContext.Provider>
    );
};

const Toast = ({ message, type, onClose }) => {
    const config = {
        success: {
            icon: CheckCircle,
            bg: 'bg-emerald-50',
            border: 'border-emerald-200',
            text: 'text-emerald-800',
            iconColor: 'text-emerald-600'
        },
        error: {
            icon: XCircle,
            bg: 'bg-rose-50',
            border: 'border-rose-200',
            text: 'text-rose-800',
            iconColor: 'text-rose-600'
        },
        warning: {
            icon: AlertCircle,
            bg: 'bg-amber-50',
            border: 'border-amber-200',
            text: 'text-amber-800',
            iconColor: 'text-amber-600'
        },
        info: {
            icon: Info,
            bg: 'bg-blue-50',
            border: 'border-blue-200',
            text: 'text-blue-800',
            iconColor: 'text-blue-600'
        }
    };

    const { icon: Icon, bg, border, text, iconColor } = config[type] || config.success;

    return (
        <div className={`${bg} ${border} ${text} border-2 rounded-2xl p-4 shadow-2xl flex items-center gap-3 min-w-[300px] max-w-md animate-in slide-in-from-right-5 duration-300`}>
            <Icon className={`w-5 h-5 ${iconColor} shrink-0`} />
            <p className="text-sm font-bold flex-1">{message}</p>
            <button onClick={onClose} className="shrink-0 hover:opacity-70 transition-opacity">
                <X className="w-4 h-4" />
            </button>
        </div>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within ToastProvider');
    }
    return context;
};
