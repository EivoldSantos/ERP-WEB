import React from 'react';
import Layout from './Layout';
import ModuleCard from './ui/ModuleCard';
import Section from './ui/Section';
import StatCard from './ui/StatCard';
import { Package, Plus, Eye, TrendingUp, AlertTriangle } from 'lucide-react';

const Estoque = () => {
  const estoqueOptions = [
    {
      title: 'Visualizar Estoque',
      icon: Eye,
      href: '/estoque/visualizar',
      description: 'Consultar produtos em estoque, quantidades e informações detalhadas',
      color: 'blue',
      badge: 'Consulta'
    },
    {
      title: 'Adicionar Produto',
      icon: Plus,
      href: '/estoque/adicionar',
      description: 'Registrar novos produtos no sistema com preços e categorias',
      color: 'green',
      badge: 'Cadastro'
    }
  ];

  const stats = [
    {
      title: 'Total de Produtos',
      value: '1,247',
      change: '+12% este mês',
      changeType: 'positive',
      icon: Package,
      color: 'primary'
    },
    {
      title: 'Produtos Ativos',
      value: '1,189',
      change: '+8% este mês',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'success'
    },
    {
      title: 'Valor Total do Estoque',
      value: 'R$ 245.890',
      change: '+15% este mês',
      changeType: 'positive',
      icon: Package,
      color: 'warning'
    }
  ];

  return (
    <Layout title="Estoque">
      <div className="space-modern">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <h1 className="text-heading-modern text-neutral-900">
            Gestão de Estoque
          </h1>
          <p className="text-body-modern text-neutral-600 max-w-2xl mx-auto">
            Controle seu inventário de forma eficiente e mantenha seus produtos organizados
          </p>
        </div>

        {/* Statistics Section */}
        <Section 
          title="Visão Geral do Estoque"
          subtitle="Estatísticas atualizadas do seu inventário"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                title={stat.title}
                value={stat.value}
                change={stat.change}
                changeType={stat.changeType}
                icon={stat.icon}
                color={stat.color}
              />
            ))}
          </div>
        </Section>

        {/* Main Actions */}
        <Section 
          title="Funcionalidades Disponíveis"
          subtitle="Selecione uma das opções abaixo para gerenciar seu estoque"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {estoqueOptions.map((option) => (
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
        </Section>

        {/* Tips Section */}
        <Section 
          title="Dicas de Gestão"
          subtitle="Siga estas recomendações para uma gestão eficiente do estoque"
        >
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold text-green-900 flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Controle de Estoque
                </h4>
                <ul className="space-y-3 text-green-800">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2"></span>
                    Mantenha sempre o estoque atualizado
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2"></span>
                    Configure alertas para produtos com baixo estoque
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2"></span>
                    Organize os produtos por categorias
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold text-green-900 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Otimização
                </h4>
                <ul className="space-y-3 text-green-800">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2"></span>
                    Faça inventários regulares
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2"></span>
                    Monitore produtos com baixa rotatividade
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2"></span>
                    Acompanhe tendências de vendas
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Section>
      </div>
    </Layout>
  );
};

export default Estoque;
