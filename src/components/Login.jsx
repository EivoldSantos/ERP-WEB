import React, { useState, useCallback, memo } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, User, Lock, Mail, BarChart3, Sparkles, Shield, Zap } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from './ui/Button';
import Input from './ui/Input';
import Card from './ui/Card';

const Login = memo(({ onAuthentication }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Preencha todos os campos');
      return;
    }

    setLoading(true);
    
    try {
      await onAuthentication(email, password, isLogin);
      toast.success(isLogin ? 'Login realizado com sucesso!' : 'Conta criada com sucesso!');
    } catch (error) {
      let errorMessage = 'Erro ao fazer login';
      
      if (error.code === 'auth/user-not-found') {
        errorMessage = 'Usuário não encontrado';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Senha incorreta';
      } else if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Este email já está em uso';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'A senha deve ter pelo menos 6 caracteres';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Email inválido';
      }
      
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [email, password, isLogin, onAuthentication]);

  const togglePasswordVisibility = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  const toggleLoginMode = useCallback(() => {
    setIsLogin(prev => !prev);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Background simples */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200"></div>

      {/* Conteúdo principal */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Card principal simples */}
          <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
            {/* Header simples */}
            <div className="text-center space-y-4">
              {/* Logo simples */}
              <div className="mx-auto w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center">
                <BarChart3 className="h-8 w-8 text-white" />
              </div>
              
              {/* Textos simples */}
              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-gray-900">
                  {isLogin ? 'Bem-vindo de volta!' : 'Crie sua conta'}
                </h1>
                <p className="text-gray-600">
                  {isLogin ? 'Acesse sua conta para continuar' : 'Comece a gerenciar seu negócio hoje'}
                </p>
              </div>
            </div>

            {/* Formulário */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Campo Email */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Campo Senha */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Senha
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Botão de submit */}
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Carregando...</span>
                    </>
                  ) : (
                    <span>{isLogin ? 'Entrar' : 'Criar Conta'}</span>
                  )}
                </button>
              </div>
            </form>

            {/* Alternar entre login/cadastro */}
            <div className="text-center">
              <button
                onClick={toggleLoginMode}
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}{' '}
                <span className="text-blue-600 hover:text-blue-700 underline">
                  {isLogin ? 'Criar conta' : 'Fazer login'}
                </span>
              </button>
            </div>

            {/* Features destacadas */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center space-y-2">
                <div className="mx-auto w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Shield className="h-5 w-5 text-green-600" />
                </div>
                <p className="text-xs text-gray-600 font-medium">Seguro</p>
              </div>
              
              <div className="text-center space-y-2">
                <div className="mx-auto w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 text-yellow-600" />
                </div>
                <p className="text-xs text-gray-600 font-medium">Rápido</p>
              </div>
              
              <div className="text-center space-y-2">
                <div className="mx-auto w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-purple-600" />
                </div>
                <p className="text-xs text-gray-600 font-medium">Moderno</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Login;
