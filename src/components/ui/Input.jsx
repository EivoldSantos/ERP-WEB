import React, { forwardRef } from 'react';
import { AlertCircle } from 'lucide-react';

const Input = forwardRef(({ 
  label, 
  error, 
  help, 
  className = '', 
  labelClassName = '',
  ...props 
}, ref) => {
  const inputClasses = `form-input ${error ? 'form-input-error' : ''} ${className}`;
  
  return (
    <div className="space-y-2">
      {label && (
        <label className={`form-label text-sm sm:text-base ${labelClassName}`}>
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={`${inputClasses} text-sm sm:text-base`}
        {...props}
      />
      {error && (
        <div className="flex items-center space-x-1">
          <AlertCircle className="w-4 h-4 text-error-500 flex-shrink-0" />
          <span className="form-error text-xs sm:text-sm">{error}</span>
        </div>
      )}
      {help && !error && (
        <p className="form-help text-xs sm:text-sm">{help}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
