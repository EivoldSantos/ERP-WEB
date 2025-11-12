import React, { useState, useEffect } from 'react';
import Layout from '../Layout';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Package, TrendingUp, Filter } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = 'http://26.232.171.144:8000';

const RankingProdutos = () => {
  const [produtos, setProdutos] = useState([]);
  const [dadosFiltrados, setDadosFiltrados] = useState([]);
  const [setores, setSetores] = useState([]);
  const [setorSelecionado, setSetorSelecionado] = useState('Todos');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAndProcessData = async () => {
      try {
        const [vendasResponse, produtosResponse] = await Promise.all([
          axios.get(`${API_BASE_URL}/listitensvendas`),
          axios.get(`${API_BASE_URL}/listprodutos`)
        ]);

        const vendasData = vendasResponse.data;
        const produtosData = produtosResponse.data;

        // Criar mapa de setores
        const setorLookup = produtosData.reduce((map, produto) => {
          map[produto.produto.toLowerCase()] = produto.setor;
          return map;
        }, {});

        // Agregar vendas
        const vendasAgregadas = vendasData.reduce((acc, item) => {
          const nome = item.nomeProduto;
          const quantidade = parseInt(item.quantidade, 10);
          const setor = setorLookup[nome.toLowerCase()] || 'Não Categorizado';

          if (acc[nome]) {
            acc[nome].vendas += quantidade;
          } else {
            acc[nome] = { nome: nome, vendas: quantidade, setor: setor };
          }
          return acc;
        }, {});

        const produtosProcessados = Object.values(vendasAgregadas).sort((a, b) => b.vendas - a.vendas);
        setProdutos(produtosProcessados);
        setSetores(['Todos', ...new Set(produtosProcessados.map(p => p.setor))]);

      } catch (err) {
        setError(err.message);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAndProcessData();
  }, []);

  // Filtrar dados por setor
  useEffect(() => {
    let filtrados;
    if (setorSelecionado === 'Todos') {
      filtrados = produtos;
    } else {
      filtrados = produtos.filter(p => p.setor === setorSelecionado);
    }
    setDadosFiltrados(filtrados);
  }, [setorSelecionado, produtos]);

  const chartData = dadosFiltrados.slice(0, 10).map(p => ({
    nome: p.nome.length > 15 ? p.nome.substring(0, 15) + '...' : p.nome,
    vendas: p.vendas
  }));

  const pieData = dadosFiltrados.slice(0, 5).map(p => ({
    name: p.nome.length > 10 ? p.nome.substring(0, 10) + '...' : p.nome,
    value: p.vendas
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  if (loading) {
    return (
      <Layout title="Ranking de Produtos">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout title="Ranking de Produtos">
        <div className="text-center py-12">
          <p className="text-red-600">Erro: {error}</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Ranking de Produtos">
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Produtos Mais Vendidos</h2>
          <p className="text-lg text-gray-600">Análise de vendas por produto</p>
        </div>

        {/* Filtros */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Filter className="h-5 w-5 mr-2" />
            Filtrar por Setor
          </h3>
          <div className="flex flex-wrap gap-2">
            {setores.map(setor => (
              <button
                key={setor}
                onClick={() => setSetorSelecionado(setor)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  setorSelecionado === setor
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {setor}
              </button>
            ))}
          </div>
        </div>

        {dadosFiltrados.length > 0 ? (
          <>
            {/* Gráfico de Barras */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
                Top 10 Produtos Mais Vendidos
              </h3>
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="nome" 
                      angle={-45}
                      textAnchor="end"
                      height={100}
                      fontSize={12}
                    />
                    <YAxis />
                    <Tooltip 
                      formatter={(value) => [`${value} vendas`, 'Quantidade']}
                      labelStyle={{ color: '#374151' }}
                    />
                    <Bar dataKey="vendas" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Gráfico de Pizza */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
                Distribuição dos Top 5 Produtos
              </h3>
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value} vendas`, 'Quantidade']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Tabela de Detalhes */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Detalhes dos Produtos</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Posição
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Produto
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Setor
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Vendas
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {dadosFiltrados.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          #{index + 1}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.nome}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {item.setor}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-blue-600">
                          {item.vendas} vendas
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              Nenhum produto encontrado para o setor selecionado.
            </p>
          </div>
        )}

        {/* Estatísticas */}
        {dadosFiltrados.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Package className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total de Produtos</p>
                  <p className="text-2xl font-bold text-gray-900">{dadosFiltrados.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total de Vendas</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {dadosFiltrados.reduce((total, item) => total + item.vendas, 0)}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Produto Líder</p>
                  <p className="text-lg font-bold text-gray-900">
                    {dadosFiltrados[0]?.nome || 'N/A'}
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

export default RankingProdutos;
