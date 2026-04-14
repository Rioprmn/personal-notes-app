import { useEffect, useState } from 'react';
import './App.css';
import { getUserLogged } from './utils/network-data';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import { LanguageProvider } from './contexts/LanguageContext.jsx';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import NoteDetailPage from './pages/NoteDetailPage';

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('accessToken');
      if (token) {
        const { data } = await getUserLogged();
        if (data) {
          setUser(data);
          setCurrentPage('home');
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
      setCurrentPage('home');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    setUser(null);
    setCurrentPage('login');
  };

  const handleViewNoteDetail = (noteId) => {
    setSelectedNoteId(noteId);
    setCurrentPage('detail');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedNoteId(null);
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
        {!user ? (
          currentPage === 'login' ? (
            <LoginPage
              onLoginSuccess={handleLoginSuccess}
              onSwitchToRegister={() => setCurrentPage('register')}
            />
          ) : (
            <RegisterPage
              onRegisterSuccess={() => setCurrentPage('login')}
              onSwitchToLogin={() => setCurrentPage('login')}
            />
          )
        ) : currentPage === 'detail' ? (
          <NoteDetailPage
            noteId={selectedNoteId}
            onBack={handleBackToHome}
            onNoteDeleted={handleBackToHome}
          />
        ) : (
          <HomePage
            user={user}
            onLogout={handleLogout}
            onViewNoteDetail={handleViewNoteDetail}
          />
        )}
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
