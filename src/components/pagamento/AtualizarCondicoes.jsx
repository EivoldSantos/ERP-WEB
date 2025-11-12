import React, { useState, useEffect, useCallback } from 'react';
import Layout from '../Layout';
import { Settings, Search, RefreshCw, Edit, Trash2, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const API_BASE_URL = 'http://26.232.171.144:8000';

const AtualizarCondicoes = () => {
  const [condicoes, setCondicoes] = useState([]);
  const [filteredCondicoes, setFilteredCondicoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    descricao: '',
    codPagamento: '',
    ativo: ''
  });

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

  const handleEdit = (condicao) => {
    setEditingId(condicao.codigo);
    setEditForm({
      descricao: condicao.descricao || '',
      codPagamento: condicao.codPagamento || '',
      ativo: condicao.ativo || ''
    });
  };

  const handleSave = async (id) => {
    try {
      await axios.put(`${API_BASE_URL}/atualizarcondicao/${id}`, editForm);
      toast.success('Condição atualizada com sucesso!');
      setEditingId(null);
      fetchCondicoes();
    } catch (error) {
      console.error('Erro ao atualizar condição:', error);
      toast.error('Erro ao atualizar condição');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir esta condição?')) {
      try {
        await axios.delete(`${API_BASE_URL}/deletecondicao/${id}`);
        toast.success('Condição excluída com sucesso!');
        fetchCondicoes();
      } catch (error) {
        console.error('Erro ao excluir condição:', error);
        toast.error('Erro ao excluir condição');
      }
    }
  };

  if (loading && !refreshing) {
    return (
      <Layout title="Atualizar Condições de Pagamento">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Atualizar Condições de Pagamento">
      <div className="space-y-6">
        {/* Header com busca */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Gerenciar Condições de Pagamento</h2>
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
              {searchQuery ? "Nenhuma condição encontrada para sua pesquisa." : "Nenhuma condição de pagamento cadastrada."}
            </p>
          </div>
        )}

        {/* Lista de condições */}
        {filteredCondicoes.length > 0 && (
          <div className="space-y-4">
            {filteredCondicoes.map((condicao) => (
              <div key={condicao.codigo} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                {editingId === condicao.codigo ? (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Editando Condição</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Descrição
                        </label>
                        <input
                          type="text"
                          value={editForm.descricao}
                          onChange={(e) => setEditForm(prev => ({ ...prev, descricao: e.target.value }))}
                          className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Código da Forma de Pagamento
                        </label>
                        <input
                          type="number"
                          value={editForm.codPagamento}
                          onChange={(e) => setEditForm(prev => ({ ...prev, codPagamento: e.target.value }))}
                          className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Status
                        </label>
                        <select
                          value={editForm.ativo}
                          onChange={(e) => setEditForm(prev => ({ ...prev, ativo: e.target.value }))}
                          className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="Sim">Ativo</option>
                          <option value="Não">Inativo</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => setEditingId(null)}
                        className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={() => handleSave(condicao.codigo)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                      >
                        Salvar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="p-2 bg-orange-100 rounded-lg mr-4">
                        <Settings className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{condicao.descricao}</h3>
                        <p className="text-sm text-gray-600">Código: {condicao.codigo} | Forma: {condicao.codPagamento}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        condicao.ativo === "Sim" 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {condicao.ativo === "Sim" ? "Ativo" : "Inativo"}
                      </span>
                      <button
                        onClick={() => handleEdit(condicao)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-md"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(condicao.codigo)}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-md"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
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
                  <Settings className="h-6 w-6 text-green-600" />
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
                  <Settings className="h-6 w-6 text-red-600" />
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

export default AtualizarCondicoes;
