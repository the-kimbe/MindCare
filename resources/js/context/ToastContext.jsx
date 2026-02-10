import { createContext, useContext } from 'react';
import { toast, Toaster } from 'react-hot-toast';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {

    const success = (message) => {
        toast.success(message, { position: 'top-right' });
    };

    const error = (message) => {
        toast.error(message, { position: 'top-right' });
    };

    const info = (message) => {
        toast(message, { position: 'top-right' });
    };

    const loading = (message = "Processing...") => {
        return toast.loading(message, { position: 'top-right' });
    };

    const dismiss = (id) => {
        toast.dismiss(id);
    };



    return (
        <ToastContext.Provider value={{ success, error, info, loading, dismiss }}>
            {children}
            <Toaster
                position="top-right"
                reverseOrder={false}
            />
        </ToastContext.Provider>
    );
};

// custom hook for cleaner usage
export const useToast = () => {

    const context = useContext(ToastContext);

    if (!context) {
        throw new Error("useToast must be used within ToastProvider");
    }

    return context;
};
