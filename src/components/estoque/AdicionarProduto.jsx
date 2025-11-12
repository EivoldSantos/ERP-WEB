import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../Layout';
import { Package, Save, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const API_BASE_URL = 'http://26.232.171.144:8000';

const AdicionarProduto = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    produto: '',
    tipoUnidade: '',
    setor: '',
    quantidade: '',
    custoCompra: '',
    margemLucro: '',
    precoDeVenda: '',
    ativo: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const { produto, tipoUnidade, setor, quantidade, custoCompra, margemLucro, precoDeVenda, ativo } = formData;
    
    if (!produto.trim() || !tipoUnidade.trim() || !setor.trim() || !quantidade || !custoCompra || !margemLucro || !precoDeVenda || !ativo) {
      toast.error('Preencha todos os campos!');
      return;
    }

    setLoading(true);

    try {
      const produtoData = {
        produto: produto.trim(),
        tipoUnidade: tipoUnidade.trim(),
        setor: setor.trim(),
        quantidade: parseInt(quantidade),
        custoCompra: parseFloat(custoCompra),
        margemLucro: parseFloat(margemLucro),
        precoDeVenda: parseFloat(precoDeVenda),
        ativo: ativo
      };

      await axios.post(`${API_BASE_URL}/createprodutos`, produtoData);
      
      toast.success('Produto adicionado com sucesso!');
      setFormData({
        produto: '',
        tipoUnidade: '',
        setor: '',
        quantidade: '',
        custoCompra: '',
        margemLucro: '',
        precoDeVenda: '',
        ativo: ''
      });
      
      setTimeout(() => {
        navigate('/estoque');
      }, 2000);

    } catch (error) {
      console.error('Erro ao adicionar produto:', error);
      toast.error('Erro ao adicionar produto. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Adicionar Produto">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
          <div className="text-center mb-8">
            <div className="mx-auto h-16 w-16 bg-green-600 rounded-full flex items-center justify-center mb-4">
              <Package className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Adicionar Produto ao Estoque</h2>
            <p className="text-gray-600 mt-2">Registre um novo produto no sistema</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="produto" className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do Produto *
                </label>
                <input
                  type="text"
                  id="produto"
                  name="produto"
                  value={formData.produto}
                  onChange={handleChange}
                  className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Nome do produto"
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="tipoUnidade" className="block text-sm font-medium text-gray-700 mb-2">
                  Tipo de Unidade *
                </label>
                <input
                  type="text"
                  id="tipoUnidade"
                  name="tipoUnidade"
                  value={formData.tipoUnidade}
                  onChange={handleChange}
                  className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Ex: Unidade, Kg, Litro"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="setor" className="block text-sm font-medium text-gray-700 mb-2">
                  Setor *
                </label>
                <input
                  type="text"
                  id="setor"
                  name="setor"
                  value={formData.setor}
                  onChange={handleChange}
                  className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Ex: Eletrônicos, Roupas, Alimentos"
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="quantidade" className="block text-sm font-medium text-gray-700 mb-2">
                  Quantidade Inicial *
                </label>
                <input
                  type="number"
                  id="quantidade"
                  name="quantidade"
                  value={formData.quantidade}
                  onChange={handleChange}
                  className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="0"
                  min="0"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="custoCompra" className="block text-sm font-medium text-gray-700 mb-2">
                  Custo de Compra (R$) *
                </label>
                <input
                  type="number"
                  id="custoCompra"
                  name="custoCompra"
                  value={formData.custoCompra}
                  onChange={handleChange}
                  step="0.01"
                  className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="0.00"
                  min="0"
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="margemLucro" className="block text-sm font-medium text-gray-700 mb-2">
                  Margem de Lucro (%) *
                </label>
                <input
                  type="number"
                  id="margemLucro"
                  name="margemLucro"
                  value={formData.margemLucro}
                  onChange={handleChange}
                  className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="0"
                  min="0"
                  max="100"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="precoDeVenda" className="block text-sm font-medium text-gray-700 mb-2">
                  Preço de Venda (R$) *
                </label>
                <input
                  type="number"
                  id="precoDeVenda"
                  name="precoDeVenda"
                  value={formData.precoDeVenda}
                  onChange={handleChange}
                  step="0.01"
                  className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="0.00"
                  min="0"
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="ativo" className="block text-sm font-medium text-gray-700 mb-2">
                  Status *
                </label>
                <select
                  id="ativo"
                  name="ativo"
                  value={formData.ativo}
                  onChange={handleChange}
                  className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  disabled={loading}
                >
                  <option value="">Selecione o status</option>
                  <option value="Sim">Ativo</option>
                  <option value="Não">Inativo</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => navigate('/estoque')}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
                disabled={loading}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Salvando...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Adicionar Produto
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-8 bg-green-50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-green-900 mb-2">Dicas:</h3>
            <ul className="text-sm text-green-800 space-y-1">
              <li>• Use nomes descritivos para facilitar a identificação</li>
              <li>• Configure a margem de lucro adequada ao seu negócio</li>
              <li>• Mantenha o preço de venda sempre atualizado</li>
              <li>• Produtos inativos não aparecerão nas vendas</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdicionarProduto;
