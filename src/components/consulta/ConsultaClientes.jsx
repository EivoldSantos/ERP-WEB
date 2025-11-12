import React, { useState, useEffect, useCallback } from 'react';
import Layout from '../Layout';
import { Users, Search, RefreshCw, Phone, CheckCircle, XCircle, Edit, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const API_BASE_URL = 'http://26.232.171.144:8000';

const ConsultaClientes = () => {
  const [clientes, setClientes] = useState([]);
  const [filteredClientes, setFilteredClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState(null);
  const [editingCliente, setEditingCliente] = useState(null);
  const [editFormData, setEditFormData] = useState({
    nome: '',
    numeroTelefone: '',
    situacao: ''
  });
  const [editLoading, setEditLoading] = useState(false);

  const fetchClientes = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/listclientes`);
      const data = response.data;
      
      if (Array.isArray(data)) {
        setClientes(data);
        setFilteredClientes(data);
        setError(null);
      } else {
        setClientes([]);
        setFilteredClientes([]);
        throw new Error("Dados recebidos não são uma lista válida de clientes.");
      }
    } catch (err) {
      console.error("Erro ao buscar clientes:", err);
      setError(err.message || "Não foi possível carregar os clientes. Verifique sua conexão.");
      toast.error("Erro ao carregar clientes");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchClientes();
  }, [fetchClientes]);

  // Filtrar clientes baseado na busca
  useEffect(() => {
    if (searchQuery === '') {
      setFilteredClientes(clientes);
    } else {
      const lowercasedQuery = searchQuery.toLowerCase();
      const filtered = clientes.filter(cliente => {
        const nome = cliente.nome ? cliente.nome.toLowerCase() : '';
        const telefone = cliente.numeroTelefone ? cliente.numeroTelefone.toString() : '';
        return nome.includes(lowercasedQuery) || telefone.includes(lowercasedQuery);
      });
      setFilteredClientes(filtered);
    }
  }, [searchQuery, clientes]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setSearchQuery('');
    setError(null);
    fetchClientes();
  }, [fetchClientes]);

  const formatPhone = (phone) => {
    if (!phone) return 'Não informado';
    const phoneStr = phone.toString();
    if (phoneStr.length === 11) {
      return `(${phoneStr.slice(0, 2)}) ${phoneStr.slice(2, 7)}-${phoneStr.slice(7)}`;
    }
    return phoneStr;
  };

  const handleEditClick = (cliente) => {
    setEditingCliente(cliente);
    setEditFormData({
      nome: cliente.nome || '',
      numeroTelefone: cliente.numeroTelefone || '',
      situacao: cliente.situacao || ''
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
    
    if (!editFormData.nome.trim() || !editFormData.numeroTelefone.trim() || !editFormData.situacao) {
      toast.error('Preencha todos os campos!');
      return;
    }

    setEditLoading(true);

    try {
      const updatedData = {
        codigo: editingCliente.codigo,
        nome: editFormData.nome.trim(),
        numeroTelefone: editFormData.numeroTelefone.trim(),
        situacao: editFormData.situacao
      };

      await axios.put(`${API_BASE_URL}/atualizarcliente`, updatedData);
      
      toast.success('Cliente atualizado com sucesso!');
      setEditingCliente(null);
      fetchClientes(); // Recarregar a lista
      
    } catch (error) {
      console.error('Erro ao atualizar cliente:', error);
      toast.error('Erro ao atualizar cliente. Tente novamente.');
    } finally {
      setEditLoading(false);
    }
  };

  const handleEditCancel = () => {
    setEditingCliente(null);
    setEditFormData({
      nome: '',
      numeroTelefone: '',
      situacao: ''
    });
  };

  if (loading && !refreshing) {
    return (
      <Layout title="Consulta de Clientes">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Consulta de Clientes">
      <div className="space-y-6">
        {/* Header com busca */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Lista de Clientes</h2>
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
              placeholder="Pesquisar por nome ou telefone..."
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
              <XCircle className="h-5 w-5 text-red-600 mr-2" />
              <span className="text-red-800">{error}</span>
            </div>
            <button
              onClick={() => {
                setLoading(true);
                setSearchQuery('');
                fetchClientes();
              }}
              className="mt-2 text-sm text-red-600 hover:text-red-800 underline"
            >
              Tentar Novamente
            </button>
          </div>
        )}

        {/* Lista vazia */}
        {filteredClientes.length === 0 && !loading && !error && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              {searchQuery ? "Nenhum cliente encontrado para sua pesquisa." : "Nenhum cliente cadastrado."}
            </p>
          </div>
        )}

        {/* Lista de clientes */}
        {filteredClientes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClientes.map((cliente) => (
              <div key={cliente.codigo} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 rounded-lg mr-3">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{cliente.nome}</h3>
                      <p className="text-sm text-gray-600">Código: {cliente.codigo}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      cliente.situacao === "Sim" 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {cliente.situacao === "Sim" ? "Ativo" : "Inativo"}
                    </span>
                    <button
                      onClick={() => handleEditClick(cliente)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Editar cliente"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <Phone className="h-4 w-4 mr-2" />
                    <span className="text-sm">{formatPhone(cliente.numeroTelefone)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal de Edição */}
        {editingCliente && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Editar Cliente</h3>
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
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      name="nome"
                      value={editFormData.nome}
                      onChange={handleEditChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Nome completo do cliente"
                      disabled={editLoading}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Telefone *
                    </label>
                    <input
                      type="tel"
                      name="numeroTelefone"
                      value={editFormData.numeroTelefone}
                      onChange={handleEditChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="(11) 99999-9999"
                      disabled={editLoading}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Situação *
                    </label>
                    <select
                      name="situacao"
                      value={editFormData.situacao}
                      onChange={handleEditChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      disabled={editLoading}
                      required
                    >
                      <option value="">Selecione a situação</option>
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
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 flex items-center"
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
        {filteredClientes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total de Clientes</p>
                  <p className="text-2xl font-bold text-gray-900">{filteredClientes.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Clientes Ativos</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {filteredClientes.filter(c => c.situacao === "Sim").length}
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
                  <p className="text-sm font-medium text-gray-600">Clientes Inativos</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {filteredClientes.filter(c => c.situacao === "Não").length}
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

export default ConsultaClientes;
