import React, { useState, useEffect, Suspense, lazy, useCallback, memo } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';

// Componentes principais - carregamento imediato
import Login from './components/Login';
import MainLayout from './components/layout/MainLayout';

// Lazy loading para componentes pesados
const Dashboard = lazy(() => import('./components/Dashboard'));
const Cadastro = lazy(() => import('./components/Cadastro'));
const Estoque = lazy(() => import('./components/Estoque'));
const Vendas = lazy(() => import('./components/Vendas'));
const Consulta = lazy(() => import('./components/Consulta'));
const Pagamento = lazy(() => import('./components/Pagamento'));
const DashboardAnalytics = lazy(() => import('./components/DashboardAnalytics'));

// Subcomponentes - lazy loading
const CadastroCliente = lazy(() => import('./components/cadastro/CadastroCliente'));
const CadastroProduto = lazy(() => import('./components/cadastro/CadastroProduto'));
const CadastroFormaPagamento = lazy(() => import('./components/cadastro/CadastroFormaPagamento'));
const CadastroCondicoes = lazy(() => import('./components/cadastro/CadastroCondicoes'));

const VisualizarEstoque = lazy(() => import('./components/estoque/VisualizarEstoque'));
const AdicionarProduto = lazy(() => import('./components/estoque/AdicionarProduto'));

const ConsultaClientes = lazy(() => import('./components/consulta/ConsultaClientes'));
const ConsultaVendas = lazy(() => import('./components/consulta/ConsultaVendas'));
const ConsultaFormaPagamento = lazy(() => import('./components/consulta/ConsultaFormaPagamento'));
const ConsultarCondicoes = lazy(() => import('./components/consulta/ConsultarCondicoes'));

const RankingClientes = lazy(() => import('./components/dashboard/RankingClientes'));
const RankingProdutos = lazy(() => import('./components/dashboard/RankingProdutos'));
const RankingFormaPagamento = lazy(() => import('./components/dashboard/RankingFormaPagamento'));

const AtualizarCondicoes = lazy(() => import('./components/pagamento/AtualizarCondicoes'));
const AtualizarFormaPagamento = lazy(() => import('./components/pagamento/AtualizarFormaPagamento'));

// Componente de loading otimizado
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
  </div>
);

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleAuthentication = useCallback(async (email, password, isLogin) => {
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
    } catch (error) {
      throw error;
    }
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Toaster position="top-right" />
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route 
              path="/login" 
              element={
                user ? <Navigate to="/dashboard" replace /> : 
                <Login onAuthentication={handleAuthentication} />
              } 
            />
            <Route 
              path="/dashboard" 
              element={
                user ? (
                  <MainLayout user={user}>
                    <Dashboard user={user} onLogout={handleLogout} />
                  </MainLayout>
                ) : 
                <Navigate to="/login" replace />
              } 
            />
            
            {/* Rotas de Cadastro */}
            <Route path="/cadastro" element={user ? <MainLayout user={user}><Cadastro /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/cadastro/cliente" element={user ? <MainLayout user={user}><CadastroCliente /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/cadastro/produto" element={user ? <MainLayout user={user}><CadastroProduto /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/cadastro/forma-pagamento" element={user ? <MainLayout user={user}><CadastroFormaPagamento /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/cadastro/condicoes" element={user ? <MainLayout user={user}><CadastroCondicoes /></MainLayout> : <Navigate to="/login" replace />} />
            
            {/* Rotas de Estoque */}
            <Route path="/estoque" element={user ? <MainLayout user={user}><Estoque /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/estoque/visualizar" element={user ? <MainLayout user={user}><VisualizarEstoque /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/estoque/adicionar" element={user ? <MainLayout user={user}><AdicionarProduto /></MainLayout> : <Navigate to="/login" replace />} />
            
            {/* Rotas de Vendas */}
            <Route path="/vendas" element={user ? <MainLayout user={user}><Vendas /></MainLayout> : <Navigate to="/login" replace />} />
            
            {/* Rotas de Consulta */}
            <Route path="/consulta" element={user ? <MainLayout user={user}><Consulta /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/consulta/clientes" element={user ? <MainLayout user={user}><ConsultaClientes /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/consulta/vendas" element={user ? <MainLayout user={user}><ConsultaVendas /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/consulta/forma-pagamento" element={user ? <MainLayout user={user}><ConsultaFormaPagamento /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/consulta/condicoes" element={user ? <MainLayout user={user}><ConsultarCondicoes /></MainLayout> : <Navigate to="/login" replace />} />
            
            {/* Rotas de Pagamento */}
            <Route path="/pagamento" element={user ? <MainLayout user={user}><Pagamento /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/pagamento/condicoes" element={user ? <MainLayout user={user}><AtualizarCondicoes /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/pagamento/forma-pagamento" element={user ? <MainLayout user={user}><AtualizarFormaPagamento /></MainLayout> : <Navigate to="/login" replace />} />
            
            {/* Rotas de Dashboard Analytics */}
            <Route path="/dashboard-analytics" element={user ? <MainLayout user={user}><DashboardAnalytics /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/dashboard/ranking-clientes" element={user ? <MainLayout user={user}><RankingClientes /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/dashboard/ranking-produtos" element={user ? <MainLayout user={user}><RankingProdutos /></MainLayout> : <Navigate to="/login" replace />} />
            <Route path="/dashboard/ranking-forma-pagamento" element={user ? <MainLayout user={user}><RankingFormaPagamento /></MainLayout> : <Navigate to="/login" replace />} />
            
            {/* Rota padrão */}
            <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
