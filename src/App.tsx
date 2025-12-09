import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { MainLayout } from './components/Layout';
import { ProtectedRoute, RoleRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { DocumentVerification } from './pages/DocumentVerification';
import { Dashboard } from './pages/Dashboard';
import { Courses } from './pages/Courses';
import { ProjectMatching } from './pages/ProjectMatching';
import { CollaborativeWorkspace } from './pages/CollaborativeWorkspace';
import { OrgDashboard } from './pages/OrgDashboard';
import { CreateProject } from './pages/CreateProject';
import { SolutionBoard } from './components/SolutionBoard';
import { Articles } from './pages/Articles';
import { Events } from './pages/Events';
import './App.css';

function AppContent() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/signup" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Signup />} />
      <Route path="/document-verification/:role" element={<DocumentVerification />} />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/courses"
        element={
          <ProtectedRoute>
            <MainLayout>
              <RoleRoute allowedRoles={['user']}>
                <Courses />
              </RoleRoute>
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/projects"
        element={
          <ProtectedRoute>
            <MainLayout>
              <RoleRoute allowedRoles={['user']}>
                <ProjectMatching />
              </RoleRoute>
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/workspaces/:id"
        element={
          <ProtectedRoute>
            <MainLayout>
              <CollaborativeWorkspace />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/org-dashboard"
        element={
          <ProtectedRoute>
            <MainLayout>
              <RoleRoute allowedRoles={['ngo', 'company']}>
                <OrgDashboard />
              </RoleRoute>
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/create-project"
        element={
          <ProtectedRoute>
            <MainLayout>
              <RoleRoute allowedRoles={['ngo', 'company']}>
                <CreateProject />
              </RoleRoute>
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/articles"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Articles />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/events"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Events />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/solution-board"
        element={
          <ProtectedRoute>
            <MainLayout>
              <SolutionBoard />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* Redirect root to dashboard if authenticated, else to login */}
      <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
