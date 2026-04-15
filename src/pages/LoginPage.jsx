import { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useInput from '../hooks/useInput';
import { login, putAccessToken } from '../utils/network-data';
import { ThemeContext } from '../contexts/ThemeContext.jsx';
import { LanguageContext } from '../contexts/LanguageContext.jsx';

export default function LoginPage({ onLoginSuccess }) {
  const navigate = useNavigate();
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { t, toggleLang } = useContext(LanguageContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: loginError, data } = await login({ email, password });

    if (loginError) {
      setError(t.loginError);
      setLoading(false);
      return;
    }

    if (data?.accessToken) {
      putAccessToken(data.accessToken);
      onLoginSuccess();
      navigate('/');
    }
  };

  return (
    <div className={`auth-page ${theme}`}>
      <div className="auth-top-actions">
        <button className="icon-btn" onClick={toggleTheme} title={theme === 'light' ? t.darkTheme : t.lightTheme}>
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <button className="icon-btn lang-btn" onClick={toggleLang}>{t.langBtn}</button>
      </div>

      <div className="auth-container">
        <h1>{t.login}</h1>
        <p className="auth-subtitle">{t.loginSubtitle}</p>

        <form onSubmit={handleLogin} className="auth-form">
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label htmlFor="email">{t.email}</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={onEmailChange}
              placeholder={t.emailPlaceholder}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">{t.password}</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={onPasswordChange}
              placeholder={t.passwordPlaceholder}
              required
              disabled={loading}
            />
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? t.loginLoading : t.loginBtn}
          </button>
        </form>

        <div className="auth-link">
          {t.noAccount}{' '}
          <Link to="/register" className="link-btn">{t.registerHere}</Link>
        </div>
      </div>
    </div>
  );
}
