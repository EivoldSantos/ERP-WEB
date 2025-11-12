import React, { useState } from 'react';
import { Menu, Bell, Search, User, Settings, BarChart3, LogOut } from 'lucide-react';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

const Header = ({ user, onLogout }) => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="bg-white border-b border-neutral-200 sticky top-0 z-30">
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        {/* Left Section */}
        <div className="flex items-center space-x-4 min-w-0 flex-1">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-lg font-semibold text-neutral-900 break-words overflow-wrap-anywhere">Gsoft Web</h1>
              <p className="text-xs text-neutral-500">Sistema de Gestão</p>
            </div>
          </div>
          
          {/* Search */}
          <div className="hidden sm:block relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-neutral-400" />
            </div>
            <input
              type="text"
              placeholder="Buscar..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-full text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              aria-label="Campo de busca"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
          {/* User Menu */}
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
            <div className="hidden md:block text-right min-w-0">
              <p className="text-sm font-medium text-neutral-900 break-words overflow-wrap-anywhere" title={user?.email || 'Usuário'}>
                {user?.email?.split('@')[0] || 'Usuário'}
              </p>
              <p className="text-xs text-neutral-500">Administrador</p>
            </div>
            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0" title={user?.email || 'Usuário'}>
              <User className="w-4 h-4 text-primary-600" />
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="flex-shrink-0"
              title="Fazer logout do sistema"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
