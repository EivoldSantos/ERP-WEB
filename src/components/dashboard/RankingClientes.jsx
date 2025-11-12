import React, { useState, useEffect } from 'react';
import Layout from '../Layout';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, TrendingUp, DollarSign } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = 'http://26.232.171.144:8000';

const RankingClientes = () => {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchClientes = async () => {
      try {
        // Buscar dados reais de clientes e vendas
        const [clientesRes, vendasRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/listclientes`),
          axios.get(`${API_BASE_URL}/listvendas`)
        ]);
        
        const clientesData = clientesRes.data;
        const vendasData = vendasRes.data;

        // Calcular dados reais de vendas por cliente
        const vendasPorCliente = {};
        
        vendasData.forEach(venda => {
          const nomeCliente = venda.nomeCliente;
          if (!vendasPorCliente[nomeCliente]) {
            vendasPorCliente[nomeCliente] = {
              totalVendas: 0,
              valorTotal: 0,
              quantidadeCompras: 0
            };
          }
          vendasPorCliente[nomeCliente].totalVendas += 1;
          vendasPorCliente[nomeCliente].valorTotal += parseFloat(venda.valorTotaldeVenda) || 0;
          vendasPorCliente[nomeCliente].quantidadeCompras += 1;
        });

        // Combinar dados de clientes com dados reais de vendas
        const clientesComVendas = clientesData.map(cliente => {
          const dadosVendas = vendasPorCliente[cliente.nome] || {
            totalVendas: 0,
            valorTotal: 0,
            quantidadeCompras: 0
          };
          
          return {
            ...cliente,
            ...dadosVendas
          };
        });

        // Ordenar por valor total
        const clientesOrdenados = clientesComVendas.sort((a, b) => b.valorTotal - a.valorTotal);
        setClientes(clientesOrdenados);

      } catch (err) {
        setError(err.message);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchClientes();
  }, []);

  const chartData = clientes.slice(0, 10).map((cliente, index) => ({
    nome: cliente.nome.length > 15 ? cliente.nome.substring(0, 15) + '...' : cliente.nome,
    valorTotal: cliente.valorTotal,
    totalVendas: cliente.totalVendas
  }));

  if (loading) {
    return (
      <Layout title="Ranking de Clientes">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout title="Ranking de Clientes">
        <div className="text-center py-12">
          <p className="text-red-600">Erro: {error}</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Ranking de Clientes">
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Clientes que Mais Compraram</h2>
          <p className="text-lg text-gray-600">Análise de performance dos clientes</p>
        </div>

        {clientes.length > 0 ? (
          <>
            {/* Gráfico de Barras */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
                Top 10 Clientes por Valor Total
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
                        name === 'valorTotal' ? `R$ ${value.toFixed(2)}` : value,
                        name === 'valorTotal' ? 'Valor Total' : 'Total de Vendas'
                      ]}
                      labelStyle={{ color: '#374151' }}
                    />
                    <Bar dataKey="valorTotal" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Tabela de Detalhes */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Ranking Completo</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Posição
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Cliente
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Total de Vendas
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
                    {clientes.map((cliente, index) => (
                      <tr key={cliente.codigo} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          #{index + 1}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {cliente.nome}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {cliente.totalVendas}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                          R$ {cliente.valorTotal.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            cliente.situacao === "Sim" 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {cliente.situacao === "Sim" ? "Ativo" : "Inativo"}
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
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              Nenhum cliente encontrado.
            </p>
          </div>
        )}

        {/* Estatísticas */}
        {clientes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total de Clientes</p>
                  <p className="text-2xl font-bold text-gray-900">{clientes.length}</p>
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
                    R$ {clientes.reduce((total, cliente) => total + cliente.valorTotal, 0).toFixed(2)}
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
                  <p className="text-sm font-medium text-gray-600">Cliente Top</p>
                  <p className="text-lg font-bold text-gray-900">
                    {clientes[0]?.nome || 'N/A'}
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

export default RankingClientes;
