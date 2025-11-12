import React, { useState, useEffect, useCallback } from 'react';
import Layout from '../Layout';
import { Settings, Search, RefreshCw, CheckCircle, XCircle, Edit, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const API_BASE_URL = 'http://26.232.171.144:8000';

const ConsultarCondicoes = () => {
  const [condicoes, setCondicoes] = useState([]);
  const [filteredCondicoes, setFilteredCondicoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState(null);
  const [editingCondicao, setEditingCondicao] = useState(null);
  const [editFormData, setEditFormData] = useState({
    descricao: '',
    codPagamento: '',
    ativo: ''
  });
  const [editLoading, setEditLoading] = useState(false);

  const fetchCondicoes = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/listcondicoes`);
      const data = response.data;
      
      if (Array.isArray(data)) {
        setCondicoes(data);
        setFilteredCondicoes(data);
        setError(null);
      } else {
        setCondicoes([]);
        setFilteredCondicoes([]);
        throw new Error("Dados recebidos não são uma lista válida de condições de pagamento.");
      }
    } catch (err) {
      console.error("Erro ao buscar condições de pagamento:", err);
      setError(err.message || "Não foi possível carregar as condições de pagamento. Verifique sua conexão.");
      toast.error("Erro ao carregar condições de pagamento");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchCondicoes();
  }, [fetchCondicoes]);

  // Filtrar condições baseado na busca
  useEffect(() => {
    if (searchQuery === '') {
      setFilteredCondicoes(condicoes);
    } else {
      const lowercasedQuery = searchQuery.toLowerCase();
      const filtered = condicoes.filter(condicao => {
        const descricao = condicao.descricao ? condicao.descricao.toLowerCase() : '';
        const codigo = condicao.codigo ? condicao.codigo.toString() : '';
        return descricao.includes(lowercasedQuery) || codigo.includes(lowercasedQuery);
      });
      setFilteredCondicoes(filtered);
    }
  }, [searchQuery, condicoes]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setSearchQuery('');
    setError(null);
    fetchCondicoes();
  }, [fetchCondicoes]);

  const handleEditClick = (condicao) => {
    setEditingCondicao(condicao);
    setEditFormData({
      descricao: condicao.descricao || '',
      codPagamento: condicao.codPagamento || '',
      ativo: condicao.ativo || ''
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
    
    if (!editFormData.descricao.trim() || !editFormData.codPagamento || !editFormData.ativo) {
      toast.error('Preencha todos os campos!');
      return;
    }

    setEditLoading(true);

    try {
      const updatedData = {
        codigo: editingCondicao.codigo,
        descricao: editFormData.descricao.trim(),
        codPagamento: editFormData.codPagamento,
        ativo: editFormData.ativo
      };

      await axios.put(`${API_BASE_URL}/atualizarcondicao`, updatedData);
      
      toast.success('Condição de pagamento atualizada com sucesso!');
      setEditingCondicao(null);
      fetchCondicoes(); // Recarregar a lista
      
    } catch (error) {
      console.error('Erro ao atualizar condição de pagamento:', error);
      toast.error('Erro ao atualizar condição de pagamento. Tente novamente.');
    } finally {
      setEditLoading(false);
    }
  };

  const handleEditCancel = () => {
    setEditingCondicao(null);
    setEditFormData({
      descricao: '',
      codPagamento: '',
      ativo: ''
    });
  };

  if (loading && !refreshing) {
    return (
      <Layout title="Consulta de Condições de Pagamento">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Consulta de Condições de Pagamento">
      <div className="space-y-6">
        {/* Header com busca */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Condições de Pagamento</h2>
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
              placeholder="Pesquisar por descrição ou código..."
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
                fetchCondicoes();
              }}
              className="mt-2 text-sm text-red-600 hover:text-red-800 underline"
            >
              Tentar Novamente
            </button>
          </div>
        )}

        {/* Lista vazia */}
        {filteredCondicoes.length === 0 && !loading && !error && (
          <div className="text-center py-12">
            <Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              {searchQuery ? "Nenhuma condição de pagamento encontrada para sua pesquisa." : "Nenhuma condição de pagamento cadastrada."}
            </p>
          </div>
        )}

        {/* Lista de condições de pagamento */}
        {filteredCondicoes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCondicoes.map((condicao) => (
              <div key={condicao.codigo} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-orange-100 rounded-lg mr-3">
                      <Settings className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{condicao.descricao}</h3>
                      <p className="text-sm text-gray-600">Código: {condicao.codigo}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      condicao.ativo === "Sim" 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {condicao.ativo === "Sim" ? "Ativo" : "Inativo"}
                    </span>
                    <button
                      onClick={() => handleEditClick(condicao)}
                      className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                      title="Editar condição de pagamento"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <span className="text-sm">Forma de Pagamento: {condicao.codPagamento}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    {condicao.ativo === "Sim" ? (
                      <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                    ) : (
                      <XCircle className="h-4 w-4 mr-2 text-red-600" />
                    )}
                    <span className="text-sm">
                      {condicao.ativo === "Sim" ? "Disponível para vendas" : "Não disponível para vendas"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal de Edição */}
        {editingCondicao && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Editar Condição de Pagamento</h3>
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
                      Descrição da Condição *
                    </label>
                    <input
                      type="text"
                      name="descricao"
                      value={editFormData.descricao}
                      onChange={handleEditChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Ex: À vista, 30 dias, Parcelado"
                      disabled={editLoading}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Código da Forma de Pagamento *
                    </label>
                    <input
                      type="number"
                      name="codPagamento"
                      value={editFormData.codPagamento}
                      onChange={handleEditChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Código da forma de pagamento"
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
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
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
                      className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50 flex items-center"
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
        {filteredCondicoes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Settings className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total de Condições</p>
                  <p className="text-2xl font-bold text-gray-900">{filteredCondicoes.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Condições Ativas</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {filteredCondicoes.filter(c => c.ativo === "Sim").length}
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
                  <p className="text-sm font-medium text-gray-600">Condições Inativas</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {filteredCondicoes.filter(c => c.ativo === "Não").length}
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

export default ConsultarCondicoes;
