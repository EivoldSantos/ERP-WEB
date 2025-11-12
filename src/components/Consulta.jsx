import React from 'react';
import Layout from './Layout';
import ModuleCard from './ui/ModuleCard';
import Section from './ui/Section';
import { Search, Users, ShoppingCart, CreditCard, Settings, BarChart3, FileText } from 'lucide-react';

const Consulta = () => {
  const consultaOptions = [
    {
      title: 'Consultar Clientes',
      icon: Users,
      href: '/consulta/clientes',
      description: 'Visualizar e pesquisar clientes cadastrados com filtros avançados',
      color: 'blue',
      badge: 'Dados'
    },
    {
      title: 'Consultar Vendas',
      icon: ShoppingCart,
      href: '/consulta/vendas',
      description: 'Histórico completo e detalhes das vendas realizadas',
      color: 'green',
      badge: 'Relatórios'
    },
    {
      title: 'Formas de Pagamento',
      icon: CreditCard,
      href: '/consulta/forma-pagamento',
      description: 'Listar e gerenciar formas de pagamento configuradas',
      color: 'purple',
      badge: 'Configuração'
    },
    {
      title: 'Condições de Pagamento',
      icon: Settings,
      href: '/consulta/condicoes',
      description: 'Visualizar e editar condições de pagamento disponíveis',
      color: 'orange',
      badge: 'Configuração'
    }
  ];

  const features = [
    {
      icon: Search,
      title: 'Busca Avançada',
      description: 'Filtros inteligentes para encontrar informações rapidamente'
    },
    {
      icon: BarChart3,
      title: 'Relatórios Detalhados',
      description: 'Visualize dados em gráficos e tabelas organizadas'
    },
    {
      icon: FileText,
      title: 'Exportação de Dados',
      description: 'Exporte relatórios em diferentes formatos'
    }
  ];

  return (
    <Layout title="Consultas">
      <div className="space-y-6 lg:space-y-8">
        {/* Header Section - Compacto e Responsivo */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900">
            Módulo de Consultas
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto px-4">
            Acesse informações e relatórios detalhados do sistema com ferramentas avançadas
          </p>
        </div>

        {/* Features Section - Grid Responsivo */}
        <div className="space-y-4">
          <div className="text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-semibold text-neutral-900 mb-2">
              Funcionalidades Disponíveis
            </h2>
            <p className="text-sm text-neutral-600">
              Explore os recursos de consulta e análise de dados
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 sm:gap-6">
            {consultaOptions.map((option) => (
              <ModuleCard
                key={option.title}
                title={option.title}
                description={option.description}
                icon={option.icon}
                href={option.href}
                color={option.color}
                badge={option.badge}
              />
            ))}
          </div>
        </div>

        {/* Features Overview - Grid Responsivo */}
        <div className="space-y-4">
          <div className="text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-semibold text-neutral-900 mb-2">
              Recursos Avançados
            </h2>
            <p className="text-sm text-neutral-600">
              Tecnologia moderna para análise de dados
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl border border-neutral-200 p-4 sm:p-6 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="p-2 sm:p-3 bg-primary-100 rounded-xl flex-shrink-0">
                    <feature.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary-600" />
                  </div>
                  <div className="space-y-1 sm:space-y-2">
                    <h3 className="font-semibold text-sm sm:text-base text-neutral-900">{feature.title}</h3>
                    <p className="text-xs sm:text-sm text-neutral-600">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section - Responsivo */}
        <div className="space-y-4">
          <div className="text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-semibold text-neutral-900 mb-2">
              Vantagens do Sistema
            </h2>
            <p className="text-sm text-neutral-600">
              Por que escolher nossas ferramentas de consulta
            </p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-blue-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <div className="space-y-3 sm:space-y-4">
                <h4 className="font-semibold text-base sm:text-lg text-blue-900">Análise Inteligente</h4>
                <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-blue-800">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Visualize todos os dados cadastrados no sistema</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Filtre e pesquise informações específicas</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Monitore o histórico de operações</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-3 sm:space-y-4">
                <h4 className="font-semibold text-base sm:text-lg text-blue-900">Relatórios Profissionais</h4>
                <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-blue-800">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Exporte relatórios para análise</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Gráficos e visualizações interativas</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span>Dados em tempo real</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Consulta;
