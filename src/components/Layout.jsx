import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import Button from './ui/Button';

const Layout = ({ children, title, showBackButton = true, className = '' }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header - Responsivo */}
      <header className="bg-white shadow-sm border-b border-neutral-200">
        <div className="container">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-3 sm:py-4 gap-3 sm:gap-4">
            <div className="flex items-center space-x-2 sm:space-x-4 w-full sm:w-auto">
              {showBackButton && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.history.back()}
                  className="flex items-center text-xs sm:text-sm"
                >
                  <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Voltar</span>
                </Button>
              )}
              <Link to="/dashboard">
                <Button variant="primary" size="sm" className="flex items-center text-xs sm:text-sm">
                  <Home className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Dashboard</span>
                </Button>
              </Link>
            </div>
            <div className="w-full sm:w-auto text-center sm:text-right">
              <h1 className="text-lg sm:text-xl lg:text-2xl text-neutral-900 font-heading">{title}</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Responsivo */}
      <main className="container py-4 sm:py-6 lg:py-8">
        <div className={`animate-fade-in ${className}`}>
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
