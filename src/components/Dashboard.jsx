import React, { useState, useMemo, useCallback, memo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Package, 
  ShoppingCart, 
  Search, 
  CreditCard, 
  BarChart3, 
  Settings, 
  LogOut,
  Plus,
  Eye,
  TrendingUp,
  ChevronRight,
  Activity,
  DollarSign,
  Users,
  RefreshCw
} from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Badge from './ui/Badge';
import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = 'http://26.232.171.144:8000';

const Dashboard = memo(({ user, onLogout }) => {
  const navigate = useNavigate();
  const [themeColor, setThemeColor] = useState('purple');
  const [isSettingsModalVisible, setSettingsModalVisible] = useState(false);
  
  // Estados para dados das APIs
  const [dashboardData, setDashboardData] = useState({
    totalClientes: 0,
    totalProdutos: 0,
    vendasHoje: 0,
    faturamentoHoje: 0,
    totalFormasPagamento: 0,
    loading: true,
    error: null
  });

  // Memoizar dados dos apps com informações dinâmicas
  const apps = useMemo(() => [
    { 
      name: 'Cadastro', 
      icon: User, 
      route: '/cadastro',
      color: 'bg-primary-500',
      description: 'Gerenciar clientes, produtos e configurações',
      stats: dashboardData.loading ? 'Carregando...' : `${dashboardData.totalClientes} clientes`
    },
    { 
      name: 'Estoque', 
      icon: Package, 
      route: '/estoque',
      color: 'bg-secondary-500',
      description: 'Controle de produtos e inventário',
      stats: dashboardData.loading ? 'Carregando...' : `${dashboardData.totalProdutos} produtos`
    },
    { 
      name: 'Vendas', 
      icon: ShoppingCart, 
      route: '/vendas',
      color: 'bg-warning-500',
      description: 'Registrar e gerenciar vendas',
      stats: dashboardData.loading ? 'Carregando...' : `${dashboardData.vendasHoje} vendas hoje`
    },
    { 
      name: 'Consulta', 
      icon: Search, 
      route: '/consulta',
      color: 'bg-info-500',
      description: 'Consultar dados e relatórios',
      stats: 'Relatórios'
    },
    { 
      name: 'Pagamento', 
      icon: CreditCard, 
      route: '/pagamento',
      color: 'bg-neutral-500',
      description: 'Configurar formas de pagamento',
      stats: dashboardData.loading ? 'Carregando...' : `${dashboardData.totalFormasPagamento || 0} formas ativas`
    },
    { 
      name: 'Analytics', 
      icon: BarChart3, 
      route: '/dashboard-analytics',
      color: 'bg-error-500',
      description: 'Análises e relatórios avançados',
      stats: 'Insights'
    },
  ], [dashboardData.totalClientes, dashboardData.totalProdutos, dashboardData.vendasHoje, dashboardData.loading]);

  const themeOptions = useMemo(() => [
    { name: 'Roxo (Padrão)', value: 'purple', color: 'bg-purple-500' },
    { name: 'Azul Clássico', value: '#2196F3', color: 'bg-blue-500' },
    { name: 'Verde Esmeralda', value: '#4CAF50', color: 'bg-green-500' },
    { name: 'Laranja Vibrante', value: '#FF9800', color: 'bg-orange-500' },
    { name: 'Vermelho Intenso', value: '#F44336', color: 'bg-red-500' },
  ], []);

  const handleLogout = useCallback(() => {
    onLogout();
    navigate('/login');
  }, [onLogout, navigate]);

  // Função para buscar dados do dashboard
  const fetchDashboardData = useCallback(async () => {
    try {
      setDashboardData(prev => ({ ...prev, loading: true, error: null }));
      
      const [clientesRes, produtosRes, vendasRes, formasRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/listclientes`),
        axios.get(`${API_BASE_URL}/listprodutos`),
        axios.get(`${API_BASE_URL}/listvendas`),
        axios.get(`${API_BASE_URL}/listformas`)
      ]);

      const clientes = clientesRes.data || [];
      const produtos = produtosRes.data || [];
      const vendas = vendasRes.data || [];
      const formas = formasRes.data || [];

      // Calcular vendas de hoje
      const hoje = new Date().toISOString().split('T')[0];
      const vendasHoje = vendas.filter(venda => {
        if (!venda.dataVenda) return false;
        const dataVenda = new Date(venda.dataVenda).toISOString().split('T')[0];
        return dataVenda === hoje;
      });

      // Calcular faturamento de hoje
      const faturamentoHoje = vendasHoje.reduce((total, venda) => {
        return total + (parseFloat(venda.valorTotaldeVenda) || 0);
      }, 0);

      setDashboardData({
        totalClientes: clientes.length,
        totalProdutos: produtos.length,
        vendasHoje: vendasHoje.length,
        faturamentoHoje: faturamentoHoje,
        totalFormasPagamento: formas.length,
        loading: false,
        error: null
      });

    } catch (error) {
      console.error('Erro ao buscar dados do dashboard:', error);
      setDashboardData(prev => ({
        ...prev,
        loading: false,
        error: 'Erro ao carregar dados'
      }));
      toast.error('Erro ao carregar dados do dashboard');
    }
  }, []);

  // Carregar dados ao montar o componente
  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleThemeChange = useCallback((color) => {
    setThemeColor(color);
  }, []);

  const toggleSettingsModal = useCallback(() => {
    setSettingsModalVisible(prev => !prev);
  }, []);

  return (
    <>
      <div className="section">
        {/* Welcome Section */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1"></div>
            <h1 className="text-display-modern text-neutral-900 flex-1">
              Bem-vindo ao Gsoft Web!
            </h1>
            <div className="flex-1 flex justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={fetchDashboardData}
                disabled={dashboardData.loading}
                className="flex items-center gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${dashboardData.loading ? 'animate-spin' : ''}`} />
                Atualizar
              </Button>
            </div>
          </div>
          <p className="text-body-modern text-neutral-600 max-w-3xl mx-auto px-4">
            Gerencie seu negócio de forma eficiente com nossa plataforma completa de gestão empresarial
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid-responsive-4 mb-8 sm:mb-12">
          <Card className="p-4 sm:p-6">
            <div className="flex items-center">
              <div className="p-2 sm:p-3 bg-primary-100 rounded-xl flex-shrink-0">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-primary-600" />
              </div>
              <div className="ml-3 sm:ml-4 min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-neutral-600">Total Clientes</p>
                <p className="text-xl sm:text-2xl font-bold text-neutral-900">
                  {dashboardData.loading ? (
                    <div className="animate-pulse bg-neutral-200 h-6 w-8 rounded"></div>
                  ) : (
                    dashboardData.totalClientes
                  )}
                </p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4 sm:p-6">
            <div className="flex items-center">
              <div className="p-2 sm:p-3 bg-secondary-100 rounded-xl flex-shrink-0">
                <Package className="w-5 h-5 sm:w-6 sm:h-6 text-secondary-600" />
              </div>
              <div className="ml-3 sm:ml-4 min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-neutral-600">Produtos</p>
                <p className="text-xl sm:text-2xl font-bold text-neutral-900">
                  {dashboardData.loading ? (
                    <div className="animate-pulse bg-neutral-200 h-6 w-8 rounded"></div>
                  ) : (
                    dashboardData.totalProdutos
                  )}
                </p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4 sm:p-6">
            <div className="flex items-center">
              <div className="p-2 sm:p-3 bg-warning-100 rounded-xl flex-shrink-0">
                <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-warning-600" />
              </div>
              <div className="ml-3 sm:ml-4 min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-neutral-600">Vendas Hoje</p>
                <p className="text-xl sm:text-2xl font-bold text-neutral-900">
                  {dashboardData.loading ? (
                    <div className="animate-pulse bg-neutral-200 h-6 w-8 rounded"></div>
                  ) : (
                    dashboardData.vendasHoje
                  )}
                </p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4 sm:p-6">
            <div className="flex items-center">
              <div className="p-2 sm:p-3 bg-success-100 rounded-xl flex-shrink-0">
                <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-success-600" />
              </div>
              <div className="ml-3 sm:ml-4 min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-neutral-600">Faturamento</p>
                <p className="text-xl sm:text-2xl font-bold text-neutral-900">
                  {dashboardData.loading ? (
                    <div className="animate-pulse bg-neutral-200 h-6 w-16 rounded"></div>
                  ) : (
                    `R$ ${dashboardData.faturamentoHoje.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                  )}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Apps Grid */}
        <div className="grid-responsive mb-8 sm:mb-12">
          {apps.map((app) => (
            <Link key={app.name} to={app.route}>
              <Card interactive className="p-4 sm:p-6 h-full">
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className={`p-2 sm:p-3 rounded-xl ${app.color} text-white flex-shrink-0`}>
                    <app.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-400 flex-shrink-0" />
                </div>
                <h3 className="text-heading-sm sm:text-heading-md text-neutral-900 font-heading mb-2">
                  {app.name}
                </h3>
                <p className="text-neutral-600 text-xs sm:text-sm mb-3 line-clamp-2">
                  {app.description}
                </p>
                <Badge variant="info" size="sm" className="text-xs">
                  {app.stats}
                </Badge>
              </Card>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8 sm:mb-12">
          <h3 className="text-heading-md sm:text-heading-lg text-neutral-900 font-heading mb-4 sm:mb-6">Ações Rápidas</h3>
          <div className="grid-responsive-4">
            <Link to="/vendas">
              <Card interactive className="p-3 sm:p-4">
                <div className="flex items-center">
                  <div className="p-2 bg-success-100 rounded-lg mr-3 flex-shrink-0">
                    <Plus className="h-4 w-4 sm:h-5 sm:w-5 text-success-600" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-neutral-900">Nova Venda</span>
                </div>
              </Card>
            </Link>
            
            <Link to="/estoque/visualizar">
              <Card interactive className="p-3 sm:p-4">
                <div className="flex items-center">
                  <div className="p-2 bg-primary-100 rounded-lg mr-3 flex-shrink-0">
                    <Eye className="h-4 w-4 sm:h-5 sm:w-5 text-primary-600" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-neutral-900">Ver Estoque</span>
                </div>
              </Card>
            </Link>
            
            <Link to="/dashboard-analytics">
              <Card interactive className="p-3 sm:p-4">
                <div className="flex items-center">
                  <div className="p-2 bg-info-100 rounded-lg mr-3 flex-shrink-0">
                    <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-info-600" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-neutral-900">Relatórios</span>
                </div>
              </Card>
            </Link>
            
            <Link to="/consulta/clientes">
              <Card interactive className="p-3 sm:p-4">
                <div className="flex items-center">
                  <div className="p-2 bg-warning-100 rounded-lg mr-3 flex-shrink-0">
                    <Search className="h-4 w-4 sm:h-5 sm:w-5 text-warning-600" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-neutral-900">Consultar</span>
                </div>
              </Card>
            </Link>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      {isSettingsModalVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md animate-scale-in">
            <Card.Header>
              <h3 className="text-heading-md text-neutral-900 font-heading text-center">Personalizar Cores</h3>
            </Card.Header>
            <Card.Content>
              <div className="space-y-3">
                {themeOptions.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => handleThemeChange(color.value)}
                    className={`w-full flex items-center p-4 rounded-lg border-2 transition-all duration-200 ${
                      themeColor === color.value 
                        ? 'border-primary-500 bg-primary-50' 
                        : 'border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full ${color.color} mr-3`}></div>
                    <span className="text-sm font-medium text-neutral-900">{color.name}</span>
                  </button>
                ))}
              </div>
            </Card.Content>
            <Card.Footer>
              <Button
                variant="primary"
                onClick={toggleSettingsModal}
                className="w-full"
              >
                Fechar
              </Button>
            </Card.Footer>
          </Card>
        </div>
      )}

      {/* Settings Button */}
      <Button
        variant="primary"
        size="lg"
        onClick={toggleSettingsModal}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 z-40"
      >
        <Settings className="h-5 w-5 sm:h-6 sm:w-6" />
      </Button>
    </>
  );
});

export default Dashboard;
