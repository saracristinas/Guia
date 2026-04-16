import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';

import AppLayout from '@/components/layout/AppLayout';
import Dashboard from '@/pages/Dashboard';
import MapaPerfil from '@/pages/MapaPerfil';
import Carreira from '@/pages/Carreira';
import Comunicacao from '@/pages/Comunicacao';
import Postura from '@/pages/Postura';
import Medo from '@/pages/Medo';
import PlanoEntrada from '@/pages/PlanoEntrada';
import Experiencia from '@/pages/Experiencia';
import Crescimento from '@/pages/Crescimento';
import Projetos from '@/pages/Projetos';
import Networking from '@/pages/Networking';
import Entrevista from '@/pages/Entrevista';
import PlanoAcao from '@/pages/PlanoAcao';
import DiarioDevelopment from '@/pages/DiarioDevelopment';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') return <UserNotRegisteredError />;
    else if (authError.type === 'auth_required') { navigateToLogin(); return null; }
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/perfil" element={<MapaPerfil />} />
        <Route path="/carreira" element={<Carreira />} />
        <Route path="/comunicacao" element={<Comunicacao />} />
        <Route path="/postura" element={<Postura />} />
        <Route path="/medo" element={<Medo />} />
        <Route path="/plano-entrada" element={<PlanoEntrada />} />
        <Route path="/experiencia" element={<Experiencia />} />
        <Route path="/crescimento" element={<Crescimento />} />
        <Route path="/projetos" element={<Projetos />} />
        <Route path="/networking" element={<Networking />} />
        <Route path="/entrevista" element={<Entrevista />} />
        <Route path="/plano-acao" element={<PlanoAcao />} />
        <Route path="/diario" element={<DiarioDevelopment />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}
export default App
