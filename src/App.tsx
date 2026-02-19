import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Pages
import HomePage from './pages/public/HomePage';
import AnalyzePage from './pages/public/AnalyzePage';
import PlantsPage from './pages/public/PlantsPage';
import DiseasesPage from './pages/public/DiseasesPage';
import LoginPage from './pages/auth/LoginPage';
import AdminDashboard from './pages/admin/Dashboard';
import UsersManagement from './pages/admin/UsersManagement';
import PlantsManagement from './pages/admin/PlantsManagement';
import DiseasesManagement from './pages/admin/DiseasesManagement';
import AIProvidersManagement from './pages/admin/AIProvidersManagement';
import SubscriptionsManagement from './pages/admin/SubscriptionsManagement';

// Components
import ProtectedRoute from './components/common/ProtectedRoute';
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/analyze" element={<AnalyzePage />} />
            <Route path="/plants" element={<PlantsPage />} />
            <Route path="/diseases" element={<DiseasesPage />} />
            <Route path="/login" element={<LoginPage />} />
          </Route>

          {/* Admin Routes */}
          <Route element={<ProtectedRoute adminOnly />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<UsersManagement />} />
              <Route path="/admin/plants" element={<PlantsManagement />} />
              <Route path="/admin/diseases" element={<DiseasesManagement />} />
              <Route path="/admin/ai" element={<AIProvidersManagement />} />
              <Route path="/admin/subscriptions" element={<SubscriptionsManagement />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <Toaster position="top-right" />
      </Router>
    </QueryClientProvider>
  );
}

export default App;
