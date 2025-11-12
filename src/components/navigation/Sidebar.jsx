import React, { useState, useMemo, useCallback, memo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Users, 
  Package, 
  ShoppingCart, 
  Search, 
  CreditCard, 
  BarChart3, 
  Settings,
  Menu,
  X,
  LogOut,
  ChevronRight
} from 'lucide-react';
import Button from '../ui/Button';

const Sidebar = memo(({ user, onLogout, isOpen, onToggle, onClose, isMobile }) => {
  const location = useLocation();
  
  const navigationItems = useMemo(() => [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: Home,
      description: 'Visão geral do sistema'
    },
    {
      name: 'Cadastro',
      href: '/cadastro',
      icon: Users,
      description: 'Gerenciar dados básicos',
      children: [
        { name: 'Clientes', href: '/cadastro/cliente' },
        { name: 'Produtos', href: '/cadastro/produto' },
        { name: 'Formas de Pagamento', href: '/cadastro/forma-pagamento' },
        { name: 'Condições', href: '/cadastro/condicoes' }
      ]
    },
    {
      name: 'Estoque',
      href: '/estoque',
      icon: Package,
      description: 'Controle de inventário',
      children: [
        { name: 'Visualizar', href: '/estoque/visualizar' },
        { name: 'Adicionar', href: '/estoque/adicionar' }
      ]
    },
    {
      name: 'Vendas',
      href: '/vendas',
      icon: ShoppingCart,
      description: 'Registrar vendas'
    },
    {
      name: 'Consultas',
      href: '/consulta',
      icon: Search,
      description: 'Relatórios e consultas',
      children: [
        { name: 'Clientes', href: '/consulta/clientes' },
        { name: 'Vendas', href: '/consulta/vendas' },
        { name: 'Formas de Pagamento', href: '/consulta/forma-pagamento' },
        { name: 'Condições', href: '/consulta/condicoes' }
      ]
    },
    {
      name: 'Pagamentos',
      href: '/pagamento',
      icon: CreditCard,
      description: 'Configurar pagamentos',
      children: [
        { name: 'Condições', href: '/pagamento/condicoes' },
        { name: 'Formas de Pagamento', href: '/pagamento/forma-pagamento' }
      ]
    },
    {
      name: 'Analytics',
      href: '/dashboard-analytics',
      icon: BarChart3,
      description: 'Análises avançadas',
      children: [
        { name: 'Ranking Clientes', href: '/dashboard/ranking-clientes' },
        { name: 'Ranking Produtos', href: '/dashboard/ranking-produtos' },
        { name: 'Ranking Pagamentos', href: '/dashboard/ranking-forma-pagamento' }
      ]
    }
  ], []);

  const [expandedItems, setExpandedItems] = useState({});

  const toggleExpanded = useCallback((itemName) => {
    setExpandedItems(prev => ({
      ...prev,
      [itemName]: !prev[itemName]
    }));
  }, []);

  const isActive = useCallback((href) => {
    return location.pathname === href || location.pathname.startsWith(href + '/');
  }, [location.pathname]);

  const NavItem = ({ item, level = 0 }) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems[item.name];
    const active = isActive(item.href);

    return (
      <div>
        <Link
          to={item.href}
          className={`nav-item ${active ? 'nav-item-active' : 'nav-item-inactive'} ${
            level > 0 ? 'ml-4 text-sm' : ''
          }`}
          onClick={() => {
            if (hasChildren) {
              toggleExpanded(item.name);
            } else if (isMobile) {
              onClose();
            }
          }}
          title={item.description}
        >
          <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
          <span className="flex-1 break-words overflow-wrap-anywhere">{item.name}</span>
          {hasChildren && (
            <ChevronRight 
              className={`w-4 h-4 transition-transform flex-shrink-0 ${isExpanded ? 'rotate-90' : ''}`} 
            />
          )}
        </Link>
        
        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1">
            {item.children.map((child) => (
              <NavItem key={child.name} item={child} level={level + 1} />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && isMobile && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 sm:w-72 bg-white border-r border-neutral-200 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:inset-0 lg:w-64
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-neutral-200">
            <div className="flex items-center space-x-3 min-w-0 flex-1">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="text-lg font-semibold text-neutral-900 break-words overflow-wrap-anywhere">ERP Web</h1>
                <p className="text-xs text-neutral-500">Sistema de Gestão</p>
              </div>
            </div>
            <button
              onClick={onToggle}
              className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 flex-shrink-0"
              aria-label="Fechar menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-neutral-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-primary-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-900 break-words overflow-wrap-anywhere" title={user?.email || 'Usuário'}>
                  {user?.email || 'Usuário'}
                </p>
                <p className="text-xs text-neutral-500">Online</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto scroll-smooth-enhanced scrollbar-thin" role="navigation" aria-label="Menu principal">
            {navigationItems.map((item) => (
              <NavItem key={item.name} item={item} />
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-neutral-200">
            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="w-full justify-start text-neutral-600 hover:text-neutral-900"
              title="Fazer logout do sistema"
            >
              <LogOut className="w-4 h-4 mr-3" />
              <span className="break-words overflow-wrap-anywhere">Sair</span>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
});

export default Sidebar;
