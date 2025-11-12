import React from 'react';
import Layout from './Layout';
import ModuleCard from './ui/ModuleCard';
import Section from './ui/Section';
import { CreditCard, Settings, Shield, Clock } from 'lucide-react';

const Pagamento = () => {
  const pagamentoOptions = [
    {
      title: 'Atualizar Condições',
      icon: Settings,
      href: '/pagamento/condicoes',
      description: 'Gerenciar condições e prazos de pagamento do sistema',
      color: 'blue',
      badge: 'Configuração'
    },
    {
      title: 'Atualizar Forma de Pagamento',
      icon: CreditCard,
      href: '/pagamento/forma-pagamento',
      description: 'Configurar e gerenciar formas de pagamento aceitas',
      color: 'green',
      badge: 'Configuração'
    }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Segurança',
      description: 'Configurações seguras para processamento de pagamentos'
    },
    {
      icon: Clock,
      title: 'Flexibilidade',
      description: 'Configure prazos e condições adequadas ao seu negócio'
    }
  ];

  return (
    <Layout title="Pagamento">
      <div className="space-modern">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <h1 className="text-heading-modern text-neutral-900">
            Módulo de Pagamento
          </h1>
          <p className="text-body-modern text-neutral-600 max-w-2xl mx-auto">
            Configure formas e condições de pagamento para otimizar suas vendas
          </p>
        </div>

        {/* Main Actions */}
        <Section 
          title="Configurações Disponíveis"
          subtitle="Gerencie as opções de pagamento do seu sistema"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pagamentoOptions.map((option) => (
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

        {/* Features Overview */}
        <Section 
          title="Recursos do Sistema"
          subtitle="Funcionalidades avançadas para gestão de pagamentos"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl border border-neutral-200 p-6 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-primary-100 rounded-xl flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-neutral-900">{feature.title}</h3>
                    <p className="text-sm text-neutral-600">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Tips Section */}
        <Section 
          title="Dicas de Configuração"
          subtitle="Siga estas recomendações para uma configuração eficiente"
        >
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold text-green-900">Configuração Inicial</h4>
                <ul className="space-y-3 text-green-800">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2"></span>
                    Configure as formas de pagamento antes de registrar vendas
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2"></span>
                    Defina condições adequadas ao seu negócio
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold text-green-900">Manutenção</h4>
                <ul className="space-y-3 text-green-800">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2"></span>
                    Mantenha as configurações sempre atualizadas
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2"></span>
                    Considere oferecer diferentes opções para seus clientes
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

export default Pagamento;
