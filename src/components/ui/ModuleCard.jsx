import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';

const ModuleCard = ({ 
  title, 
  description, 
  icon: Icon, 
  href, 
  color = 'primary',
  badge,
  external = false,
  className = '' 
}) => {
  const colorClasses = {
    primary: 'bg-primary-500 text-white',
    success: 'bg-success-500 text-white',
    warning: 'bg-warning-500 text-white',
    error: 'bg-error-500 text-white',
    neutral: 'bg-neutral-500 text-white',
    blue: 'bg-blue-500 text-white',
    green: 'bg-green-500 text-white',
    purple: 'bg-purple-500 text-white',
    orange: 'bg-orange-500 text-white'
  };

  const CardContent = () => (
    <div className="group relative bg-white rounded-xl border border-neutral-200 hover:border-neutral-300 hover:shadow-lg transition-all duration-300 p-6 h-full">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${colorClasses[color]} flex-shrink-0`}>
          <Icon className="h-6 w-6" />
        </div>
        
        <div className="flex items-center space-x-2">
          {badge && (
            <span className="px-2 py-1 text-xs font-medium bg-neutral-100 text-neutral-600 rounded-full">
              {badge}
            </span>
          )}
          {external ? (
            <ExternalLink className="h-4 w-4 text-neutral-400 group-hover:text-neutral-600 transition-colors" />
          ) : (
            <ArrowRight className="h-4 w-4 text-neutral-400 group-hover:text-neutral-600 group-hover:translate-x-1 transition-all" />
          )}
        </div>
      </div>
      
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">
          {title}
        </h3>
        <p className="text-neutral-600 text-sm leading-relaxed">
          {description}
        </p>
      </div>
      
      {/* Hover effect overlay */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );

  if (external) {
    return (
      <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer"
        className={`block ${className}`}
      >
        <CardContent />
      </a>
    );
  }

  return (
    <Link to={href} className={`block ${className}`}>
      <CardContent />
    </Link>
  );
};

export default ModuleCard;
