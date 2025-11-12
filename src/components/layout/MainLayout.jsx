import React, { useCallback, memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';
import Header from '../navigation/Header';

const MainLayout = memo(({ children, user }) => {
  const navigate = useNavigate();

  const handleLogout = useCallback(async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <Header 
        user={user}
        onLogout={handleLogout}
      />
      
      {/* Page Content */}
      <main className="animate-fade-in min-h-[calc(100vh-4rem)] content-responsive">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="max-w-full text-responsive">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
});

export default MainLayout;
