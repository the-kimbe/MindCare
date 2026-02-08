// resources/js/hooks/useToast.js
import { toast } from 'react-hot-toast';

export default function useToast() {
    const success = (message) => {
        toast.success(message, { position: 'top-right' });
    };

    const error = (message) => {
        toast.error(message, { position: 'top-right' });
    };

    const info = (message) => {
        toast(message, { position: 'top-right' });
    };

    return { success, error, info };
}
