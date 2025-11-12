import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from './Layout';
import { BarChart3, TrendingUp, Users, Package, ArrowRight } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = 'http://26.232.171.144:8000';

const DashboardAnalytics = () => {
  const [stats, setStats] = useState({
    totalClientes: 0,
    totalProdutos: 0,
    vendasHoje: 0,
    faturamentoHoje: 0,
    loading: true,
    error: null
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setStats(prev => ({ ...prev, loading: true, error: null }));
        
        const [clientesRes, produtosRes, vendasRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/listclientes`),
          axios.get(`${API_BASE_URL}/listprodutos`),
          axios.get(`${API_BASE_URL}/listvendas`)
        ]);

        const clientes = clientesRes.data || [];
        const produtos = produtosRes.data || [];
        const vendas = vendasRes.data || [];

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

        setStats({
          totalClientes: clientes.length,
          totalProdutos: produtos.length,
          vendasHoje: vendasHoje.length,
          faturamentoHoje: faturamentoHoje,
          loading: false,
          error: null
        });

      } catch (error) {
        console.error('Erro ao buscar estatísticas:', error);
        setStats(prev => ({
          ...prev,
          loading: false,
          error: 'Erro ao carregar dados'
        }));
      }
    };

    fetchStats();
  }, []);

  const analyticsOptions = [
    {
      name: 'Ranking de Clientes',
      icon: Users,
      route: '/dashboard/ranking-clientes',
      description: 'Clientes que mais compraram',
      color: 'bg-blue-500'
    },
    {
      name: 'Ranking de Produtos',
      icon: Package,
      route: '/dashboard/ranking-produtos',
      description: 'Produtos mais vendidos (Curva ABC)',
      color: 'bg-green-500'
    },
    {
      name: 'Formas de Pagamento',
      icon: TrendingUp,
      route: '/dashboard/ranking-forma-pagamento',
      description: 'Análise de formas de pagamento mais utilizadas',
      color: 'bg-purple-500'
    }
  ];

  return (
    <Layout title="Dashboard Analytics">
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Analytics</h2>
          <p className="text-lg text-gray-600">Análises e relatórios avançados do seu negócio</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {analyticsOptions.map((option) => (
            <Link
              key={option.name}
              to={option.route}
              className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 border border-gray-200 hover:border-gray-300 p-6"
            >
              <div className="flex items-start">
                <div className={`p-3 rounded-lg ${option.color} text-white mr-4`}>
                  <option.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{option.name}</h3>
                  <p className="text-gray-600 mb-4">{option.description}</p>
                  <div className="flex items-center text-blue-600 group-hover:text-blue-700">
                    <span className="text-sm font-medium">Visualizar</span>
                    <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Cards de Estatísticas Rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Clientes</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.loading ? (
                    <div className="animate-pulse bg-gray-200 h-6 w-8 rounded"></div>
                  ) : (
                    stats.totalClientes
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Package className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Produtos</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.loading ? (
                    <div className="animate-pulse bg-gray-200 h-6 w-8 rounded"></div>
                  ) : (
                    stats.totalProdutos
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Vendas Hoje</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.loading ? (
                    <div className="animate-pulse bg-gray-200 h-6 w-8 rounded"></div>
                  ) : (
                    stats.vendasHoje
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <BarChart3 className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Faturamento</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.loading ? (
                    <div className="animate-pulse bg-gray-200 h-6 w-16 rounded"></div>
                  ) : (
                    `R$ ${stats.faturamentoHoje.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Benefícios da Análise de Dados</h3>
          <ul className="text-blue-800 space-y-1">
            <li>• Identifique seus melhores clientes e produtos</li>
            <li>• Tome decisões baseadas em dados reais</li>
            <li>• Otimize seu estoque e vendas</li>
            <li>• Monitore o crescimento do seu negócio</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default DashboardAnalytics;
