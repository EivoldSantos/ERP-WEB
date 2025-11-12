import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../Layout';
import { Settings, Save, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const API_BASE_URL = 'http://26.232.171.144:8000';

const CadastroCondicoes = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    descricao: '',
    codPagamento: '',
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
    
    const { descricao, codPagamento, ativo } = formData;
    
    if (!descricao.trim() || !codPagamento || !ativo) {
      toast.error('Preencha todos os campos!');
      return;
    }

    setLoading(true);

    try {
      const condicaoData = {
        descricao: descricao.trim(),
        codPagamento: codPagamento,
        ativo: ativo
      };

      await axios.post(`${API_BASE_URL}/createcondicao`, condicaoData);
      
      toast.success('Condição de pagamento cadastrada com sucesso!');
      setFormData({ descricao: '', codPagamento: '', ativo: '' });
      
      setTimeout(() => {
        navigate('/cadastro');
      }, 2000);

    } catch (error) {
      console.error('Erro ao cadastrar condição:', error);
      toast.error('Erro ao cadastrar condição. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Cadastro de Condições de Pagamento">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
          <div className="text-center mb-8">
            <div className="mx-auto h-16 w-16 bg-orange-600 rounded-full flex items-center justify-center mb-4">
              <Settings className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Cadastro de Condições de Pagamento</h2>
            <p className="text-gray-600 mt-2">Configure uma nova condição de pagamento</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="descricao" className="block text-sm font-medium text-gray-700 mb-2">
                Descrição da Condição *
              </label>
              <input
                type="text"
                id="descricao"
                name="descricao"
                value={formData.descricao}
                onChange={handleChange}
                className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Ex: À vista, 30 dias, Parcelado"
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="codPagamento" className="block text-sm font-medium text-gray-700 mb-2">
                Código da Forma de Pagamento *
              </label>
              <input
                type="number"
                id="codPagamento"
                name="codPagamento"
                value={formData.codPagamento}
                onChange={handleChange}
                className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Código da forma de pagamento"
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
                className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                disabled={loading}
              >
                <option value="">Selecione o status</option>
                <option value="Sim">Ativo</option>
                <option value="Não">Inativo</option>
              </select>
            </div>

            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => navigate('/cadastro')}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
                disabled={loading}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Salvando...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Salvar Condição
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-8 bg-orange-50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-orange-900 mb-2">Dicas:</h3>
            <ul className="text-sm text-orange-800 space-y-1">
              <li>• Use descrições claras sobre as condições</li>
              <li>• Exemplos: À vista, 30 dias, Parcelado em 3x</li>
              <li>• O código deve corresponder a uma forma de pagamento existente</li>
              <li>• Condições inativas não aparecerão nas vendas</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CadastroCondicoes;
