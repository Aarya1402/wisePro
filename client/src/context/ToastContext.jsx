import { createContext, useContext, useEffect, useState } from 'react';

import Toast from '../components/common/Toast';

const ToastContext = createContext();

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('error'); // 'error', 'success', 'info'

  const showToast = (message, type = 'error', duration = 3000) => {
    setToastMessage(message);
    setToastType(type);
    setTimeout(() => setToastMessage(''), duration);
  };

  const showErrorToast = (message, duration = 3000) => {
    showToast(message, 'error', duration);
  };

  const showSuccessToast = (message, duration = 3000) => {
    showToast(message, 'success', duration);
  };

  useEffect(() => {
    // Make showErrorToast globally available for axios interceptor
    window.showErrorToast = showErrorToast;
  }, [showErrorToast]);

  return (
    <ToastContext.Provider
      value={{ showToast, showErrorToast, showSuccessToast }}
    >
      {children}
      {toastMessage && <Toast message={toastMessage} type={toastType} />}
    </ToastContext.Provider>
  );
};
