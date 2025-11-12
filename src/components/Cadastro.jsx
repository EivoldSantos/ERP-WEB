import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import ModuleCard from './ui/ModuleCard';
import Section from './ui/Section';
import Button from './ui/Button';
import { User, Package, CreditCard, Settings } from 'lucide-react';

const Cadastro = () => {
  const cadastroOptions = [
    {
      title: 'Cadastrar Cliente',
      icon: User,
      href: '/cadastro/cliente',
      description: 'Adicionar novos clientes ao sistema e gerenciar informações de contato',
      color: 'blue',
      badge: 'Essencial'
    },
    {
      title: 'Cadastrar Produto',
      icon: Package,
      href: '/cadastro/produto',
      description: 'Registrar produtos no estoque com preços e categorias',
      color: 'green',
      badge: 'Essencial'
    },
    {
      title: 'Forma de Pagamento',
      icon: CreditCard,
      href: '/cadastro/forma-pagamento',
      description: 'Configurar formas de pagamento aceitas pelo sistema',
      color: 'purple',
      badge: 'Configuração'
    },
    {
      title: 'Condições de Pagamento',
      icon: Settings,
      href: '/cadastro/condicoes',
      description: 'Definir condições e prazos de pagamento',
      color: 'orange',
      badge: 'Configuração'
    }
  ];

  return (
    <div className="py-6">
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.history.back()}
              className="flex items-center"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
            <Link to="/dashboard">
              <Button variant="primary" size="sm" className="flex items-center">
                <Home className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-neutral-900">Cadastro</h1>
        </div>
      </div>
      <div className="space-modern">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <h1 className="text-heading-modern text-neutral-900">
            Módulo de Cadastro
          </h1>
          <p className="text-body-modern text-neutral-600 max-w-2xl mx-auto">
            Gerencie os dados básicos do seu sistema de forma organizada e eficiente
          </p>
        </div>

        {/* Main Content */}
        <Section 
          title="Funcionalidades Disponíveis"
          subtitle="Selecione uma das opções abaixo para começar"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cadastroOptions.map((option) => (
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
          title="Dicas de Uso"
          subtitle="Siga estas recomendações para um melhor aproveitamento do sistema"
        >
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold text-blue-900">Ordem Recomendada</h4>
                <ul className="space-y-2 text-blue-800">
                  <li className="flex items-start">
                    <span className="w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center text-xs font-bold text-blue-800 mr-3 mt-0.5">1</span>
                    Cadastre primeiro os clientes
                  </li>
                  <li className="flex items-start">
                    <span className="w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center text-xs font-bold text-blue-800 mr-3 mt-0.5">2</span>
                    Configure formas de pagamento
                  </li>
                  <li className="flex items-start">
                    <span className="w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center text-xs font-bold text-blue-800 mr-3 mt-0.5">3</span>
                    Registre os produtos
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold text-blue-900">Boas Práticas</h4>
                <ul className="space-y-2 text-blue-800">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2"></span>
                    Mantenha dados sempre atualizados
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2"></span>
                    Configure condições adequadas ao seu negócio
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2"></span>
                    Organize produtos por categorias
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
};

export default Cadastro;
