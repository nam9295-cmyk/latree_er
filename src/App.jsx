import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { AcademyProvider } from './context/AcademyContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import HomePage from './pages/public/HomePage';
import ArtworkDetailPage from './pages/public/ArtworkDetailPage';
import LoginPage from './pages/admin/LoginPage';
import AdminShell from './components/admin/AdminShell';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import StudentsPage from './pages/admin/StudentsPage';
import UploadPage from './pages/admin/UploadPage';
import ArtworksPage from './pages/admin/ArtworksPage';
import ExhibitionsPage from './pages/admin/ExhibitionsPage';
import SettingsPage from './pages/admin/SettingsPage';

function ProtectedAdminRoute() {
  const location = useLocation();
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f1eb] text-sm text-on-surface-variant">
        로그인 상태를 확인하는 중입니다.
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AcademyProvider>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/artworks/:artworkId" element={<ArtworkDetailPage />} />
            <Route path="/admin/login" element={<LoginPage />} />
            <Route element={<ProtectedAdminRoute />}>
              <Route path="/admin" element={<AdminShell />}>
                <Route index element={<AdminDashboardPage />} />
                <Route path="students" element={<StudentsPage />} />
                <Route path="upload" element={<UploadPage />} />
                <Route path="artworks" element={<ArtworksPage />} />
                <Route path="exhibitions" element={<ExhibitionsPage />} />
                <Route path="settings" element={<SettingsPage />} />
              </Route>
            </Route>
          </Routes>
        </AcademyProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
