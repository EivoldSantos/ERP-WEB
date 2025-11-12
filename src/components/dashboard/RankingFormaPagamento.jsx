import React, { useState, useEffect } from 'react';
import Layout from '../Layout';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { CreditCard, TrendingUp, DollarSign } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = 'http://26.232.171.144:8000';

const RankingFormaPagamento = () => {
  const [formas, setFormas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFormas = async () => {
      try {
        // Buscar dados reais de formas de pagamento e vendas
        const [formasRes, vendasRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/listformas`),
          axios.get(`${API_BASE_URL}/listvendas`)
        ]);
        
        const formasData = formasRes.data;
        const vendasData = vendasRes.data;

        // Calcular dados reais de uso por forma de pagamento
        const usoPorForma = {};
        
        vendasData.forEach(venda => {
          const formaPagamento = venda.formaPagamento;
          if (!usoPorForma[formaPagamento]) {
            usoPorForma[formaPagamento] = {
              totalUso: 0,
              valorTotal: 0
            };
          }
          usoPorForma[formaPagamento].totalUso += 1;
          usoPorForma[formaPagamento].valorTotal += parseFloat(venda.valorTotaldeVenda) || 0;
        });

        // Calcular total geral para percentuais
        const totalGeral = Object.values(usoPorForma).reduce((sum, forma) => sum + forma.totalUso, 0);

        // Combinar dados de formas com dados reais de uso
        const formasComUso = formasData.map(forma => {
          const dadosUso = usoPorForma[forma.nome] || {
            totalUso: 0,
            valorTotal: 0
          };
          
          const percentual = totalGeral > 0 ? Math.round((dadosUso.totalUso / totalGeral) * 100) : 0;
          
          return {
            ...forma,
            ...dadosUso,
            percentual
          };
        });

        // Ordenar por total de uso
        const formasOrdenadas = formasComUso.sort((a, b) => b.totalUso - a.totalUso);
        setFormas(formasOrdenadas);

      } catch (err) {
        setError(err.message);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchFormas();
  }, []);

  const chartData = formas.slice(0, 10).map((forma, index) => ({
    nome: forma.nome.length > 15 ? forma.nome.substring(0, 15) + '...' : forma.nome,
    totalUso: forma.totalUso,
    valorTotal: forma.valorTotal
  }));

  const pieData = formas.slice(0, 5).map(forma => ({
    name: forma.nome.length > 10 ? forma.nome.substring(0, 10) + '...' : forma.nome,
    value: forma.totalUso
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  if (loading) {
    return (
      <Layout title="Ranking de Formas de Pagamento">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout title="Ranking de Formas de Pagamento">
        <div className="text-center py-12">
          <p className="text-red-600">Erro: {error}</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Ranking de Formas de Pagamento">
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Formas de Pagamento Mais Utilizadas</h2>
          <p className="text-lg text-gray-600">Análise de preferências de pagamento</p>
        </div>

        {formas.length > 0 ? (
          <>
            {/* Gráfico de Barras */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
                Top 10 Formas de Pagamento por Uso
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
                      formatter={(value, name) => [
                        value,
                        name === 'totalUso' ? 'Total de Uso' : 'Valor Total'
                      ]}
                      labelStyle={{ color: '#374151' }}
                    />
                    <Bar dataKey="totalUso" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Gráfico de Pizza */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
                Distribuição das Top 5 Formas de Pagamento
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
                    <Tooltip formatter={(value) => [`${value} usos`, 'Quantidade']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Tabela de Detalhes */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Detalhes das Formas de Pagamento</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Posição
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Forma de Pagamento
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Total de Uso
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Valor Total
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {formas.map((forma, index) => (
                      <tr key={forma.codigo} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          #{index + 1}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {forma.nome}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {forma.totalUso}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                          R$ {forma.valorTotal.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            forma.ativo === "Sim" 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {forma.ativo === "Sim" ? "Ativo" : "Inativo"}
                          </span>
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
            <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              Nenhuma forma de pagamento encontrada.
            </p>
          </div>
        )}

        {/* Estatísticas */}
        {formas.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total de Formas</p>
                  <p className="text-2xl font-bold text-gray-900">{formas.length}</p>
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
                    R$ {formas.reduce((total, forma) => total + forma.valorTotal, 0).toFixed(2)}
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
                  <p className="text-sm font-medium text-gray-600">Forma Mais Usada</p>
                  <p className="text-lg font-bold text-gray-900">
                    {formas[0]?.nome || 'N/A'}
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

export default RankingFormaPagamento;
