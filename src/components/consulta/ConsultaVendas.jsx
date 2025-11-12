import React, { useState, useEffect, useCallback } from 'react';
import Layout from '../Layout';
import { ShoppingCart, Search, RefreshCw, Calendar, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const API_BASE_URL = 'http://26.232.171.144:8000';

const ConsultaVendas = () => {
  const [vendas, setVendas] = useState([]);
  const [filteredVendas, setFilteredVendas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState(null);

  const fetchVendas = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/listvendas`);
      const data = response.data;
      
      if (Array.isArray(data)) {
        setVendas(data);
        setFilteredVendas(data);
        setError(null);
      } else {
        setVendas([]);
        setFilteredVendas([]);
        throw new Error("Dados recebidos não são uma lista válida de vendas.");
      }
    } catch (err) {
      console.error("Erro ao buscar vendas:", err);
      setError(err.message || "Não foi possível carregar as vendas. Verifique sua conexão.");
      toast.error("Erro ao carregar vendas");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchVendas();
  }, [fetchVendas]);

  // Filtrar vendas baseado na busca
  useEffect(() => {
    if (searchQuery === '') {
      setFilteredVendas(vendas);
    } else {
      const lowercasedQuery = searchQuery.toLowerCase();
      const filtered = vendas.filter(venda => {
        const cliente = venda.nomeCliente ? venda.nomeCliente.toLowerCase() : '';
        const codigo = venda.codigo ? venda.codigo.toString() : '';
        return cliente.includes(lowercasedQuery) || codigo.includes(lowercasedQuery);
      });
      setFilteredVendas(filtered);
    }
  }, [searchQuery, vendas]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setSearchQuery('');
    setError(null);
    fetchVendas();
  }, [fetchVendas]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value || 0);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Data não disponível';
    try {
      return new Date(dateString).toLocaleDateString('pt-BR');
    } catch {
      return 'Data inválida';
    }
  };

  if (loading && !refreshing) {
    return (
      <Layout title="Consulta de Vendas">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Consulta de Vendas">
      <div className="space-y-6">
        {/* Header com busca */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Histórico de Vendas</h2>
            <button
              onClick={onRefresh}
              disabled={refreshing}
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
              Atualizar
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Pesquisar por cliente ou código da venda..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Erro */}
        {error && !refreshing && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <span className="text-red-800">{error}</span>
            </div>
            <button
              onClick={() => {
                setLoading(true);
                setSearchQuery('');
                fetchVendas();
              }}
              className="mt-2 text-sm text-red-600 hover:text-red-800 underline"
            >
              Tentar Novamente
            </button>
          </div>
        )}

        {/* Lista vazia */}
        {filteredVendas.length === 0 && !loading && !error && (
          <div className="text-center py-12">
            <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              {searchQuery ? "Nenhuma venda encontrada para sua pesquisa." : "Nenhuma venda registrada."}
            </p>
          </div>
        )}

        {/* Lista de vendas */}
        {filteredVendas.length > 0 && (
          <div className="space-y-4">
            {filteredVendas.map((venda) => (
              <div key={venda.codigo} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-green-100 rounded-lg mr-3">
                      <ShoppingCart className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Venda #{venda.codigo}</h3>
                      <p className="text-sm text-gray-600">Cliente: {venda.nomeCliente}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">{formatCurrency(venda.valorTotaldeVenda)}</p>
                    <p className="text-sm text-gray-500">Total</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span className="text-sm">{formatDate(venda.dataVenda)}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <DollarSign className="h-4 w-4 mr-2" />
                    <span className="text-sm">Desconto: {venda.desconto || 0}%</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="text-sm">Valor Produtos: {formatCurrency(venda.valorProdutos)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Estatísticas */}
        {filteredVendas.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <ShoppingCart className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total de Vendas</p>
                  <p className="text-2xl font-bold text-gray-900">{filteredVendas.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Faturamento Total</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(
                      filteredVendas.reduce((total, venda) => total + (venda.valorTotaldeVenda || 0), 0)
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <DollarSign className="h-6 w-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Ticket Médio</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(
                      filteredVendas.length > 0 
                        ? filteredVendas.reduce((total, venda) => total + (venda.valorTotaldeVenda || 0), 0) / filteredVendas.length
                        : 0
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ConsultaVendas;
