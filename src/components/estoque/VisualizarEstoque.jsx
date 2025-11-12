import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../Layout';
import { Package, Search, RefreshCw, ChevronDown, ChevronRight, AlertTriangle, Plus, Edit, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

const API_BASE_URL = 'http://26.232.171.144:8000';

const VisualizarEstoque = () => {
  const navigate = useNavigate();
  const [produtos, setProdutos] = useState([]);
  const [filteredProdutos, setFilteredProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedItems, setExpandedItems] = useState(new Set());
  const [error, setError] = useState(null);
  const [editingProduto, setEditingProduto] = useState(null);
  const [editFormData, setEditFormData] = useState({
    produto: '',
    tipoUnidade: '',
    setor: '',
    quantidade: '',
    custoCompra: '',
    margemLucro: '',
    precoDeVenda: '',
    ativo: ''
  });
  const [editLoading, setEditLoading] = useState(false);

  const fetchProdutos = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/listprodutos`);
      const data = response.data;
      
      if (Array.isArray(data)) {
        setProdutos(data);
        setFilteredProdutos(data);
        setError(null);
      } else {
        setProdutos([]);
        setFilteredProdutos([]);
        throw new Error("Dados recebidos não são uma lista válida de produtos.");
      }
    } catch (err) {
      console.error("Erro ao buscar produtos:", err);
      setError(err.message || "Não foi possível carregar os produtos. Verifique sua conexão.");
      toast.error("Erro ao carregar produtos");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchProdutos();
  }, [fetchProdutos]);

  // Filtrar produtos baseado na busca
  useEffect(() => {
    if (searchQuery === '') {
      setFilteredProdutos(produtos);
    } else {
      const lowercasedQuery = searchQuery.toLowerCase();
      const filtered = produtos.filter(item => {
        const itemProduto = item.produto ? item.produto.toLowerCase() : '';
        const itemCodigo = item.codigo ? item.codigo.toString().toLowerCase() : '';
        return itemProduto.includes(lowercasedQuery) || itemCodigo.includes(lowercasedQuery);
      });
      setFilteredProdutos(filtered);
    }
  }, [searchQuery, produtos]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setSearchQuery('');
    setError(null);
    fetchProdutos();
  }, [fetchProdutos]);

  const toggleExpanded = (codigo) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(codigo)) {
      newExpanded.delete(codigo);
    } else {
      newExpanded.add(codigo);
    }
    setExpandedItems(newExpanded);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value || 0);
  };

  const handleEditClick = (produto) => {
    setEditingProduto(produto);
    setEditFormData({
      produto: produto.produto || '',
      tipoUnidade: produto.tipoUnidade || '',
      setor: produto.setor || '',
      quantidade: produto.quantidade || '',
      custoCompra: produto.custoCompra || '',
      margemLucro: produto.margemLucro || '',
      precoDeVenda: produto.precoDeVenda || '',
      ativo: produto.ativo || ''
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
    
    const { produto, tipoUnidade, setor, quantidade, custoCompra, margemLucro, precoDeVenda, ativo } = editFormData;
    
    if (!produto.trim() || !tipoUnidade.trim() || !setor.trim() || !quantidade || !custoCompra || !margemLucro || !precoDeVenda || !ativo) {
      toast.error('Preencha todos os campos!');
      return;
    }

    setEditLoading(true);

    try {
      const updatedData = {
        codigo: editingProduto.codigo,
        produto: produto.trim(),
        tipoUnidade: tipoUnidade.trim(),
        setor: setor.trim(),
        quantidade: parseInt(quantidade),
        custoCompra: parseFloat(custoCompra),
        margemLucro: parseFloat(margemLucro),
        precoDeVenda: parseFloat(precoDeVenda),
        ativo: ativo
      };

      await axios.put(`${API_BASE_URL}/atualizarproduto/${editingProduto.codigo}`, updatedData);
      
      toast.success('Produto atualizado com sucesso!');
      setEditingProduto(null);
      fetchProdutos(); // Recarregar a lista
      
    } catch (error) {
      console.error('Erro ao atualizar produto:', error);
      toast.error('Erro ao atualizar produto. Tente novamente.');
    } finally {
      setEditLoading(false);
    }
  };

  const handleEditCancel = () => {
    setEditingProduto(null);
    setEditFormData({
      produto: '',
      tipoUnidade: '',
      setor: '',
      quantidade: '',
      custoCompra: '',
      margemLucro: '',
      precoDeVenda: '',
      ativo: ''
    });
  };

  if (loading && !refreshing) {
    return (
      <Layout title="Estoque">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Visualizar Estoque">
      <div className="space-y-6">
        {/* Header com busca */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="p-3 bg-primary-100 rounded-xl mr-4">
                <Package className="h-8 w-8 text-primary-600" />
              </div>
              <div>
                <h2 className="text-heading-xl text-neutral-900 font-heading">Lista de Produtos em Estoque</h2>
                <p className="text-neutral-600">Gerencie seu inventário</p>
              </div>
            </div>
            <Button
              variant="secondary"
              onClick={onRefresh}
              loading={refreshing}
              className="flex items-center"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Atualizar
            </Button>
          </div>

          <Input
            label="Buscar produtos"
            type="text"
            placeholder="Pesquisar por nome ou código..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full"
          />
        </Card>

        {/* Erro */}
        {error && !refreshing && (
          <Card className="p-4 border-error-200 bg-error-50">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-error-600 mr-2" />
              <span className="text-error-800">{error}</span>
            </div>
            <Button
              variant="error"
              size="sm"
              onClick={() => {
                setLoading(true);
                setSearchQuery('');
                fetchProdutos();
              }}
              className="mt-2"
            >
              Tentar Novamente
            </Button>
          </Card>
        )}

        {/* Lista vazia */}
        {filteredProdutos.length === 0 && !loading && !error && (
          <Card className="p-12 text-center">
            <Package className="h-12 w-12 text-neutral-400 mx-auto mb-4" />
            <p className="text-neutral-500 text-lg">
              {searchQuery ? "Nenhum produto encontrado para sua pesquisa." : "Nenhum produto encontrado no estoque."}
            </p>
          </Card>
        )}

        {/* Lista de produtos */}
        {filteredProdutos.length > 0 && (
          <div className="space-y-3">
            {filteredProdutos.map((produto) => {
              const isExpanded = expandedItems.has(produto.codigo);
              return (
                <Card key={produto.codigo} className="overflow-hidden">
                  <button
                    onClick={() => toggleExpanded(produto.codigo)}
                    className="w-full p-4 flex items-center justify-between hover:bg-neutral-50 transition-colors"
                  >
                    <div className="flex items-center">
                      <div className="p-2 bg-primary-100 rounded-lg mr-3">
                        <Package className="h-5 w-5 text-primary-600" />
                      </div>
                      <div className="text-left">
                        <h3 className="text-lg font-semibold text-neutral-900">{produto.produto || "Nome não disponível"}</h3>
                        <p className="text-sm text-neutral-600">Código: {produto.codigo}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Badge 
                        variant={produto.ativo === "Sim" ? "success" : "error"}
                        className="mr-3"
                      >
                        {produto.ativo === "Sim" ? "Ativo" : "Inativo"}
                      </Badge>
                      {isExpanded ? (
                        <ChevronDown className="h-5 w-5 text-neutral-400" />
                      ) : (
                        <ChevronRight className="h-5 w-5 text-neutral-400" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-neutral-200 p-4 bg-neutral-50">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                        <div>
                          <label className="text-sm font-medium text-gray-600">Tipo Unidade</label>
                          <p className="text-sm text-gray-900">{produto.tipoUnidade || "--"}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-600">Setor</label>
                          <p className="text-sm text-gray-900">{produto.setor || "--"}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-600">Quantidade</label>
                          <p className="text-sm text-gray-900">{produto.quantidade || 0}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-600">Custo Compra</label>
                          <p className="text-sm text-gray-900">{formatCurrency(produto.custoCompra)}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-600">Margem Lucro</label>
                          <p className="text-sm text-gray-900">{produto.margemLucro || 0}%</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-600">Preço Venda</label>
                          <p className="text-sm text-gray-900 font-semibold text-green-600">
                            {formatCurrency(produto.precoDeVenda)}
                          </p>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => handleEditClick(produto)}
                          className="flex items-center"
                        >
                          <Edit className="h-4 w-4 mr-2" />
                          Editar Produto
                        </Button>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}

        {/* Estatísticas */}
        {filteredProdutos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Package className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total de Produtos</p>
                  <p className="text-2xl font-bold text-gray-900">{filteredProdutos.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Package className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Produtos Ativos</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {filteredProdutos.filter(p => p.ativo === "Sim").length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Package className="h-6 w-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Valor Total Estoque</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(
                      filteredProdutos.reduce((total, produto) => 
                        total + (produto.quantidade * (produto.precoDeVenda || 0)), 0
                      )
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal de Edição */}
        {editingProduto && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Editar Produto</h3>
                  <button
                    onClick={handleEditCancel}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <form onSubmit={handleEditSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nome do Produto *
                      </label>
                      <input
                        type="text"
                        name="produto"
                        value={editFormData.produto}
                        onChange={handleEditChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Nome do produto"
                        disabled={editLoading}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tipo de Unidade *
                      </label>
                      <input
                        type="text"
                        name="tipoUnidade"
                        value={editFormData.tipoUnidade}
                        onChange={handleEditChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Ex: Unidade, Kg, Litro"
                        disabled={editLoading}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Setor *
                      </label>
                      <input
                        type="text"
                        name="setor"
                        value={editFormData.setor}
                        onChange={handleEditChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Ex: Eletrônicos, Roupas, Alimentos"
                        disabled={editLoading}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Quantidade *
                      </label>
                      <input
                        type="number"
                        name="quantidade"
                        value={editFormData.quantidade}
                        onChange={handleEditChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="0"
                        min="0"
                        disabled={editLoading}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Custo de Compra (R$) *
                      </label>
                      <input
                        type="number"
                        name="custoCompra"
                        value={editFormData.custoCompra}
                        onChange={handleEditChange}
                        step="0.01"
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="0.00"
                        min="0"
                        disabled={editLoading}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Margem de Lucro (%) *
                      </label>
                      <input
                        type="number"
                        name="margemLucro"
                        value={editFormData.margemLucro}
                        onChange={handleEditChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="0"
                        min="0"
                        max="100"
                        disabled={editLoading}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preço de Venda (R$) *
                      </label>
                      <input
                        type="number"
                        name="precoDeVenda"
                        value={editFormData.precoDeVenda}
                        onChange={handleEditChange}
                        step="0.01"
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="0.00"
                        min="0"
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
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        disabled={editLoading}
                        required
                      >
                        <option value="">Selecione o status</option>
                        <option value="Sim">Ativo</option>
                        <option value="Não">Inativo</option>
                      </select>
                    </div>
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
                      className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 flex items-center"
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
      </div>
    </Layout>
  );
};

export default VisualizarEstoque;
