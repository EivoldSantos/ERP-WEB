import React from 'react';

const Section = ({ 
  title, 
  subtitle, 
  children, 
  actions,
  className = '',
  titleClassName = '',
  contentClassName = '' 
}) => {
  return (
    <section className={`space-y-6 ${className}`}>
      {(title || subtitle || actions) && (
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            {title && (
              <h2 className={`text-xl font-semibold text-neutral-900 ${titleClassName}`}>
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-neutral-600">
                {subtitle}
              </p>
            )}
          </div>
          
          {actions && (
            <div className="flex items-center space-x-3">
              {actions}
            </div>
          )}
        </div>
      )}
      
      <div className={contentClassName}>
        {children}
      </div>
    </section>
  );
};

export default Section;
