import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingState = ({ 
  message = 'Carregando...', 
  size = 'default',
  className = '' 
}) => {
  const sizeClasses = {
    small: 'h-4 w-4',
    default: 'h-8 w-8',
    large: 'h-12 w-12'
  };

  return (
    <div className={`flex flex-col items-center justify-center py-12 ${className}`}>
      <Loader2 className={`animate-spin text-primary-600 ${sizeClasses[size]}`} />
      <p className="mt-4 text-sm text-neutral-600">{message}</p>
    </div>
  );
};

export default LoadingState;
