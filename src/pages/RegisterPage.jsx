import { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useInput from '../hooks/useInput';
import { register } from '../utils/network-data';
import { ThemeContext } from '../contexts/ThemeContext.jsx';
import { LanguageContext } from '../contexts/LanguageContext.jsx';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [confirmPassword, onConfirmPasswordChange] = useInput('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { t, toggleLang } = useContext(LanguageContext);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError(t.passwordMismatch);
      return;
    }
    if (password.length < 6) {
      setError(t.passwordTooShort);
      return;
    }

    setLoading(true);
    const { error: registerError } = await register({ name, email, password });

    if (registerError) {
      setError(t.registerError);
      setLoading(false);
      return;
    }

    setLoading(false);
    alert(t.registerSuccess);
    navigate('/login');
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
        <h1>{t.register}</h1>
        <p className="auth-subtitle">{t.registerSubtitle}</p>

        <form onSubmit={handleRegister} className="auth-form">
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label htmlFor="name">{t.fullName}</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={onNameChange}
              placeholder={t.namePlaceholder}
              required
              disabled={loading}
            />
          </div>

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
              placeholder={t.passwordMinPlaceholder}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">{t.confirmPassword}</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={onConfirmPasswordChange}
              placeholder={t.confirmPasswordPlaceholder}
              required
              disabled={loading}
            />
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? t.registerLoading : t.registerBtn}
          </button>
        </form>

        <div className="auth-link">
          {t.hasAccount}{' '}
          <Link to="/login" className="link-btn">{t.loginHere}</Link>
        </div>
      </div>
    </div>
  );
}
