import React, { memo } from 'react';

const Card = memo(({ 
  children, 
  variant = 'default', 
  interactive = false, 
  className = '', 
  onClick,
  hover = false,
  ...props 
}) => {
  const baseClasses = 'card';
  
  const variantClasses = {
    default: '',
    elevated: 'card-elevated',
    interactive: 'card-interactive',
    outline: 'border-2 border-neutral-200 bg-transparent',
    glass: 'backdrop-blur-sm bg-white/80 border border-white/20'
  };
  
  const hoverClasses = hover ? 'hover:shadow-lg hover:-translate-y-1 transition-all duration-300' : '';
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${interactive ? 'card-interactive' : ''} ${hoverClasses} ${className}`;
  
  return (
    <div
      className={classes}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
});

const CardHeader = ({ children, className = '', ...props }) => (
  <div className={`px-6 py-4 border-b border-neutral-200 ${className}`} {...props}>
    {children}
  </div>
);

const CardContent = ({ children, className = '', ...props }) => (
  <div className={`px-6 py-4 ${className}`} {...props}>
    {children}
  </div>
);

const CardFooter = ({ children, className = '', ...props }) => (
  <div className={`px-6 py-4 border-t border-neutral-200 bg-neutral-50 ${className}`} {...props}>
    {children}
  </div>
);

Card.Header = CardHeader;
Card.Content = CardContent;
Card.Footer = CardFooter;

export default Card;
