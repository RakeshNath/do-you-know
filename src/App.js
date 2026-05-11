import { Route, Routes } from 'react-router-dom';
import ActiveGamesPage from './components/pages/ActiveGamesPage';
import AppLayout from './components/layout/AppLayout';
import CreateQuizPage from './components/pages/CreateQuizPage';
import HomePage from './components/pages/HomePage';
import HelpPage from './components/pages/HelpPage';
import JoinPage from './components/pages/JoinPage';
import LoginPage from './components/pages/LoginPage';
import DashboardPage from './components/pages/DashboardPage';
import ProtectedRoute from './components/layout/ProtectedRoute';
import { AuthProvider } from './auth/AuthContext';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/join" element={<JoinPage />} />
          <Route path="/host" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/dashboard/create" element={<CreateQuizPage />} />
            <Route path="/dashboard/active" element={<ActiveGamesPage />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
