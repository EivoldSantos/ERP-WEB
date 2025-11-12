import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ 
  title, 
  value, 
  change, 
  changeType = 'neutral',
  icon: Icon,
  color = 'primary',
  loading = false,
  className = '' 
}) => {
  const colorClasses = {
    primary: 'text-primary-600 bg-primary-100',
    success: 'text-success-600 bg-success-100',
    warning: 'text-warning-600 bg-warning-100',
    error: 'text-error-600 bg-error-100',
    neutral: 'text-neutral-600 bg-neutral-100'
  };

  const changeColorClasses = {
    positive: 'text-success-600',
    negative: 'text-error-600',
    neutral: 'text-neutral-600'
  };

  if (loading) {
    return (
      <div className={`bg-white rounded-xl border border-neutral-200 p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="flex items-center justify-between mb-4">
            <div className="h-4 bg-neutral-200 rounded w-24"></div>
            <div className="h-8 w-8 bg-neutral-200 rounded-lg"></div>
          </div>
          <div className="h-8 bg-neutral-200 rounded w-16 mb-2"></div>
          <div className="h-3 bg-neutral-200 rounded w-20"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-xl border border-neutral-200 p-6 hover:shadow-md transition-shadow duration-200 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-neutral-600">{title}</h3>
        {Icon && (
          <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      
      <div className="space-y-2">
        <p className="text-2xl font-bold text-neutral-900">{value}</p>
        
        {change && (
          <div className={`flex items-center text-sm ${changeColorClasses[changeType]}`}>
            {changeType === 'positive' && <TrendingUp className="h-4 w-4 mr-1" />}
            {changeType === 'negative' && <TrendingDown className="h-4 w-4 mr-1" />}
            <span>{change}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
