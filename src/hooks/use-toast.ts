import * as React from 'react';

type ToastAction = {
  type: 'ADD_TOAST' | 'UPDATE_TOAST' | 'DISMISS_TOAST' | 'REMOVE_TOAST';
  toast?: ToastProps;
  id?: string;
};

type ToastProps = {
  id: string;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  duration?: number;
};

const ToastContext = React.createContext<{
  toasts: ToastProps[];
  dispatch: React.Dispatch<ToastAction>;
}>({ toasts: [], dispatch: () => {} });

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, dispatch] = React.useReducer((state: ToastProps[], action: ToastAction) => {
    switch (action.type) {
      case 'ADD_TOAST':
        return [...state, action.toast!];
      case 'DISMISS_TOAST':
        return state.map((t) => (t.id === action.id ? { ...t, description: undefined } : t));
      case 'REMOVE_TOAST':
        return state.filter((t) => t.id !== action.id);
      default:
        return state;
    }
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, dispatch }}>
      {children}
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const { dispatch } = React.useContext(ToastContext);
  return {
    toast: (props: Omit<ToastProps, 'id'>) => {
      const id = Math.random().toString(36).substr(2, 9);
      dispatch({ type: 'ADD_TOAST', toast: { ...props, id } });
      setTimeout(() => dispatch({ type: 'REMOVE_TOAST', id }), props.duration || 5000);
    },
  };
};

export { ToastProvider, ToastContext };
