import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { getUserLogged } from './utils/network-data';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import { LanguageProvider } from './contexts/LanguageContext.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import NoteDetailPage from './pages/NoteDetailPage';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('accessToken');
      if (token) {
        const { data } = await getUserLogged();
        if (data) {
          setUser(data);
        } else {
          localStorage.removeItem('accessToken');
        }
      }
      setLoading(false);
    };
    fetchUser();
  }, []);

  const handleLoginSuccess = async () => {
    const { data } = await getUserLogged();
    if (data) {
      setUser(data);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    setUser(null);
  };

  if (loading) {
    return (
      <ThemeProvider>
        <LanguageProvider>
          <div className="loading-screen">
            <div className="spinner" />
          </div>
        </LanguageProvider>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage onLoginSuccess={handleLoginSuccess} />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route
              path="/"
              element={
                <PrivateRoute user={user}>
                  <HomePage user={user} onLogout={handleLogout} />
                </PrivateRoute>
              }
            />

            <Route
              path="/notes/:id"
              element={
                <PrivateRoute user={user}>
                  <NoteDetailPage />
                </PrivateRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
