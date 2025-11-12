import React, { useState, useEffect, useCallback } from 'react';
import Layout from '../Layout';
import { CreditCard, Search, RefreshCw, CheckCircle, XCircle, Edit, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const API_BASE_URL = 'http://26.232.171.144:8000';

const ConsultaFormaPagamento = () => {
  const [formas, setFormas] = useState([]);
  const [filteredFormas, setFilteredFormas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState(null);
  const [editingForma, setEditingForma] = useState(null);
  const [editFormData, setEditFormData] = useState({
    nome: '',
    ativo: ''
  });
  const [editLoading, setEditLoading] = useState(false);

  const fetchFormas = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/listformas`);
      const data = response.data;
      
      if (Array.isArray(data)) {
        setFormas(data);
        setFilteredFormas(data);
        setError(null);
      } else {
        setFormas([]);
        setFilteredFormas([]);
        throw new Error("Dados recebidos não são uma lista válida de formas de pagamento.");
      }
    } catch (err) {
      console.error("Erro ao buscar formas de pagamento:", err);
      setError(err.message || "Não foi possível carregar as formas de pagamento. Verifique sua conexão.");
      toast.error("Erro ao carregar formas de pagamento");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchFormas();
  }, [fetchFormas]);

  // Filtrar formas baseado na busca
  useEffect(() => {
    if (searchQuery === '') {
      setFilteredFormas(formas);
    } else {
      const lowercasedQuery = searchQuery.toLowerCase();
      const filtered = formas.filter(forma => {
        const nome = forma.nome ? forma.nome.toLowerCase() : '';
        const codigo = forma.codigo ? forma.codigo.toString() : '';
        return nome.includes(lowercasedQuery) || codigo.includes(lowercasedQuery);
      });
      setFilteredFormas(filtered);
    }
  }, [searchQuery, formas]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setSearchQuery('');
    setError(null);
    fetchFormas();
  }, [fetchFormas]);

  const handleEditClick = (forma) => {
    setEditingForma(forma);
    setEditFormData({
      nome: forma.nome || '',
      ativo: forma.ativo || ''
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    
    if (!editFormData.nome.trim() || !editFormData.ativo) {
      toast.error('Preencha todos os campos!');
      return;
    }

    setEditLoading(true);

    try {
      const updatedData = {
        codigo: editingForma.codigo,
        nome: editFormData.nome.trim(),
        ativo: editFormData.ativo
      };

      await axios.put(`${API_BASE_URL}/atualizarformapagamento`, updatedData);
      
      toast.success('Forma de pagamento atualizada com sucesso!');
      setEditingForma(null);
      fetchFormas(); // Recarregar a lista
      
    } catch (error) {
      console.error('Erro ao atualizar forma de pagamento:', error);
      toast.error('Erro ao atualizar forma de pagamento. Tente novamente.');
    } finally {
      setEditLoading(false);
    }
  };

  const handleEditCancel = () => {
    setEditingForma(null);
    setEditFormData({
      nome: '',
      ativo: ''
    });
  };

  if (loading && !refreshing) {
    return (
      <Layout title="Consulta de Formas de Pagamento">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Consulta de Formas de Pagamento">
      <div className="space-y-6">
        {/* Header com busca */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Formas de Pagamento</h2>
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
              placeholder="Pesquisar por nome ou código..."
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
                fetchFormas();
              }}
              className="mt-2 text-sm text-red-600 hover:text-red-800 underline"
            >
              Tentar Novamente
            </button>
          </div>
        )}

        {/* Lista vazia */}
        {filteredFormas.length === 0 && !loading && !error && (
          <div className="text-center py-12">
            <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              {searchQuery ? "Nenhuma forma de pagamento encontrada para sua pesquisa." : "Nenhuma forma de pagamento cadastrada."}
            </p>
          </div>
        )}

        {/* Lista de formas de pagamento */}
        {filteredFormas.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFormas.map((forma) => (
              <div key={forma.codigo} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-purple-100 rounded-lg mr-3">
                      <CreditCard className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{forma.nome}</h3>
                      <p className="text-sm text-gray-600">Código: {forma.codigo}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      forma.ativo === "Sim" 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {forma.ativo === "Sim" ? "Ativo" : "Inativo"}
                    </span>
                    <button
                      onClick={() => handleEditClick(forma)}
                      className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                      title="Editar forma de pagamento"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center text-gray-600">
                  {forma.ativo === "Sim" ? (
                    <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                  ) : (
                    <XCircle className="h-4 w-4 mr-2 text-red-600" />
                  )}
                  <span className="text-sm">
                    {forma.ativo === "Sim" ? "Disponível para vendas" : "Não disponível para vendas"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal de Edição */}
        {editingForma && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Editar Forma de Pagamento</h3>
                  <button
                    onClick={handleEditCancel}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <form onSubmit={handleEditSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nome da Forma de Pagamento *
                    </label>
                    <input
                      type="text"
                      name="nome"
                      value={editFormData.nome}
                      onChange={handleEditChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Ex: Dinheiro, Cartão de Crédito, PIX"
                      disabled={editLoading}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status *
                    </label>
                    <select
                      name="ativo"
                      value={editFormData.ativo}
                      onChange={handleEditChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      disabled={editLoading}
                      required
                    >
                      <option value="">Selecione o status</option>
                      <option value="Sim">Ativo</option>
                      <option value="Não">Inativo</option>
                    </select>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={handleEditCancel}
                      className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                      disabled={editLoading}
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={editLoading}
                      className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50 flex items-center"
                    >
                      {editLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Salvando...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          Salvar
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Estatísticas */}
        {filteredFormas.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total de Formas</p>
                  <p className="text-2xl font-bold text-gray-900">{filteredFormas.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Formas Ativas</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {filteredFormas.filter(f => f.ativo === "Sim").length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-red-100 rounded-lg">
                  <XCircle className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Formas Inativas</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {filteredFormas.filter(f => f.ativo === "Não").length}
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

export default ConsultaFormaPagamento;
