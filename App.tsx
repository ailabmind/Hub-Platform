
import * as React from 'react';
import { useAuth } from './contexts/AuthContext.tsx';
import Login from './components/Login.tsx';
import MainApp from './components/MainApp.tsx';
import { useTranslation } from 'react-i18next';

const App: React.FC = () => {
  const { user, isLoading } = useAuth();
  const { t } = useTranslation();
  
  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center text-white">
        {t('loading')}...
      </div>
    );
  }

  return user ? <MainApp /> : <Login />;
};

export default App;