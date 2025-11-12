import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from './Layout';
import Section from './ui/Section';
import { ShoppingCart, Plus, Search, Users, CreditCard, Package, Minus, Trash2, Save, ArrowLeft, Calculator, Receipt } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import Button from './ui/Button';
import Input from './ui/Input';
import Card from './ui/Card';
import Badge from './ui/Badge';

const API_BASE_URL = 'http://26.232.171.144:8000';

const Vendas = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    clientes: [],
    formas: [],
    condicoes: [],
    produtos: []
  });

  const [venda, setVenda] = useState({
    cliente: '',
    formaPagamento: '',
    condicaoPagamento: '',
    itens: [],
    desconto: 0
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  // Buscar dados iniciais
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [clientesRes, formasRes, condicoesRes, produtosRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/listclientes`).catch(err => {
          console.error('Erro ao buscar clientes:', err);
          return { data: [] };
        }),
        axios.get(`${API_BASE_URL}/listformas`).catch(err => {
          console.error('Erro ao buscar formas:', err);
          return { data: [] };
        }),
        axios.get(`${API_BASE_URL}/listcondicoes`).catch(err => {
          console.error('Erro ao buscar condições:', err);
          return { data: [] };
        }),
        axios.get(`${API_BASE_URL}/listprodutos`).catch(err => {
          console.error('Erro ao buscar produtos:', err);
          return { data: [] };
        })
      ]);

      setData({
        clientes: clientesRes.data || [],
        formas: formasRes.data || [],
        condicoes: condicoesRes.data || [],
        produtos: produtosRes.data || []
      });
    } catch (error) {
      console.error('Erro geral ao buscar dados:', error);
      toast.error('Erro ao carregar dados');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Filtrar produtos para busca
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }

    try {
      const filtered = data.produtos.filter(produto => {
        if (!produto) return false;
        
        const nomeProduto = produto.produto || produto.nome || '';
        const codigoProduto = produto.codigo ? produto.codigo.toString() : '';
        
        return nomeProduto.toLowerCase().includes(searchQuery.toLowerCase()) ||
               codigoProduto.includes(searchQuery);
      });
      setSearchResults(filtered);
    } catch (error) {
      console.error('Erro ao filtrar produtos:', error);
      setSearchResults([]);
    }
  }, [searchQuery, data.produtos]);

  // Adicionar produto à venda
  const adicionarProduto = (produto) => {
    try {
      const itemExistente = venda.itens.find(item => item.codigo === produto.codigo);
      
      if (itemExistente) {
        setVenda(prev => ({
          ...prev,
          itens: prev.itens.map(item =>
            item.codigo === produto.codigo
              ? { ...item, quantidade: item.quantidade + 1 }
              : item
          )
        }));
      } else {
        setVenda(prev => ({
          ...prev,
          itens: [...prev.itens, {
            codigo: produto.codigo,
            nome: produto.produto || produto.nome || 'Produto sem nome',
            quantidade: 1,
            preco: produto.precoDeVenda || produto.preco || 0
          }]
        }));
      }
      
      setSearchQuery('');
      setSearchResults([]);
      toast.success('Produto adicionado!');
    } catch (error) {
      console.error('Erro ao adicionar produto:', error);
      toast.error('Erro ao adicionar produto');
    }
  };

  // Remover produto da venda
  const removerProduto = (codigo) => {
    setVenda(prev => ({
      ...prev,
      itens: prev.itens.filter(item => item.codigo !== codigo)
    }));
    toast.success('Produto removido!');
  };

  // Ajustar quantidade
  const ajustarQuantidade = (codigo, ajuste) => {
    setVenda(prev => ({
      ...prev,
      itens: prev.itens.map(item =>
        item.codigo === codigo
          ? { ...item, quantidade: Math.max(0, item.quantidade + ajuste) }
          : item
      ).filter(item => item.quantidade > 0)
    }));
  };

  // Calcular totais
  const subtotal = venda.itens.reduce((total, item) => {
    const quantidade = Number(item.quantidade || 0);
    const preco = Number(item.preco || 0);
    return total + (quantidade * preco);
  }, 0);
  const valorDesconto = subtotal * (Number(venda.desconto || 0) / 100);
  const total = subtotal - valorDesconto;

  // Salvar venda
  const salvarVenda = async () => {
    if (!venda.cliente || !venda.formaPagamento || !venda.condicaoPagamento) {
      toast.error('Preencha todos os campos obrigatórios');
      return;
    }

    if (venda.itens.length === 0) {
      toast.error('Adicione pelo menos um produto');
      return;
    }

    setLoading(true);
    try {
      // Criar venda principal
      const vendaData = {
        codCliente: venda.cliente,
        CodFormadePagamento: venda.formaPagamento,
        CodCondicaoPagamento: venda.condicaoPagamento,
        valorProdutos: subtotal,
        desconto: venda.desconto,
        valorTotaldeVenda: total
      };

      const vendaResponse = await axios.post(`${API_BASE_URL}/createvenda`, vendaData);
      const vendaId = vendaResponse.data.codigo;

      // Criar itens da venda
      const itensData = venda.itens.map(item => ({
        codVenda: vendaId,
        codProduto: item.codigo,
        nomeProduto: item.nome,
        quantidade: item.quantidade,
        custoUnitariodeVenda: item.preco.toString(),
        valorTotaldeVenda: (item.quantidade * item.preco).toString()
      }));

      await axios.post(`${API_BASE_URL}/createitensvenda`, itensData);

      toast.success('Venda registrada com sucesso!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Erro ao salvar venda:', error);
      toast.error('Erro ao salvar venda');
    } finally {
      setLoading(false);
    }
  };

  if (loading && data.clientes.length === 0) {
    return (
      <Layout title="Nova Venda">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Nova Venda" showBackButton={false}>
      <div className="max-w-6xl mx-auto space-modern">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <h1 className="text-heading-modern text-neutral-900">
            Nova Venda
          </h1>
          <p className="text-body-modern text-neutral-600 max-w-2xl mx-auto">
            Registre uma nova venda no sistema de forma rápida e organizada
          </p>
        </div>

        {/* Dados Gerais */}
        <Section 
          title="Dados Gerais"
          subtitle="Informações básicas da venda"
        >
          <Card className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Cliente *</label>
              <select
                value={venda.cliente}
                onChange={(e) => setVenda(prev => ({ ...prev, cliente: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecione o cliente</option>
                {data.clientes.map(cliente => (
                  <option key={cliente.codigo} value={cliente.codigo}>
                    {cliente.nome}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Forma de Pagamento *</label>
              <select
                value={venda.formaPagamento}
                onChange={(e) => setVenda(prev => ({ ...prev, formaPagamento: e.target.value, condicaoPagamento: '' }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecione a forma</option>
                {data.formas.map(forma => (
                  <option key={forma.codigo} value={forma.codigo}>
                    {forma.nome}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Condição de Pagamento *</label>
              <select
                value={venda.condicaoPagamento}
                onChange={(e) => setVenda(prev => ({ ...prev, condicaoPagamento: e.target.value }))}
                disabled={!venda.formaPagamento}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
              >
                <option value="">Selecione a condição</option>
                {data.condicoes
                  .filter(cond => cond.codPagamento === venda.formaPagamento)
                  .map(condicao => (
                    <option key={condicao.codigo} value={condicao.codigo}>
                      {condicao.descricao}
                    </option>
                  ))}
              </select>
            </div>
          </div>
        </Card>
        </Section>

        {/* Busca de Produtos */}
        <Section 
          title="Buscar Produtos"
          subtitle="Digite o nome ou código do produto para adicionar à venda"
        >
          <Card className="p-6">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Digite o nome ou código do produto..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {searchQuery.trim() !== '' && (
              <div className="mt-4">
                {searchResults.length > 0 ? (
                  <div className="max-h-60 overflow-y-auto border border-gray-200 rounded-md">
                    {searchResults.map(produto => (
                      <div
                        key={produto.codigo}
                        onClick={() => adicionarProduto(produto)}
                        className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="font-medium text-gray-900">
                              {produto.produto || produto.nome}
                            </span>
                            {produto.codigo && (
                              <span className="text-sm text-gray-500 ml-2">
                                Código: {produto.codigo}
                              </span>
                            )}
                          </div>
                          <span className="text-blue-600 font-semibold">
                            R$ {Number(produto.precoDeVenda || produto.preco || 0).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Search className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                    <p>Nenhum produto encontrado</p>
                    <p className="text-sm">Tente buscar por outro termo</p>
                  </div>
                )}
              </div>
            )}
          </Card>
        </Section>

        {/* Itens da Venda */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Itens da Venda</h3>
          
          {venda.itens.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Nenhum produto adicionado</p>
          ) : (
            <div className="space-y-3">
              {venda.itens.map(item => (
                <div key={item.codigo} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{item.nome}</p>
                    <p className="text-sm text-gray-600">R$ {Number(item.preco || 0).toFixed(2)} / unidade</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => ajustarQuantidade(item.codigo, -1)}
                      className="p-1 text-red-600 hover:bg-red-100 rounded"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantidade}</span>
                    <button
                      onClick={() => ajustarQuantidade(item.codigo, 1)}
                      className="p-1 text-green-600 hover:bg-green-100 rounded"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removerProduto(item.codigo)}
                      className="p-1 text-red-600 hover:bg-red-100 rounded ml-2"
                    >
                      Remover
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Resumo da Venda */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumo da Venda</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>R$ {subtotal.toFixed(2)}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span>Desconto (%):</span>
              <input
                type="number"
                value={venda.desconto}
                onChange={(e) => setVenda(prev => ({ ...prev, desconto: parseFloat(e.target.value) || 0 }))}
                className="w-20 px-2 py-1 border border-gray-300 rounded text-right"
                min="0"
                max="100"
              />
            </div>
            
            <div className="flex justify-between text-lg font-semibold border-t pt-3">
              <span>Total:</span>
              <span className="text-green-600">R$ {total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Botões de Ação */}
        <div className="flex justify-end space-x-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Cancelar
          </button>
          <button
            onClick={salvarVenda}
            disabled={loading || venda.itens.length === 0}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Salvando...' : 'Finalizar Venda'}
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Vendas;
