import { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { getActiveNotes, getArchivedNotes, deleteNote, addNote } from '../utils/network-data';
import { ThemeContext } from '../contexts/ThemeContext.jsx';
import { LanguageContext } from '../contexts/LanguageContext.jsx';
import useInput from '../hooks/useInput';

export default function HomePage({ user, onLogout }) {
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const [archivedNotes, setArchivedNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('active');
  const [title, onTitleChange, resetTitle] = useInput('');
  const [body, onBodyChange, resetBody] = useInput('');
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { t, toggleLang } = useContext(LanguageContext);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    setLoading(true);
    const [activeRes, archivedRes] = await Promise.all([
      getActiveNotes(),
      getArchivedNotes(),
    ]);
    setNotes(activeRes.data || []);
    setArchivedNotes(archivedRes.data || []);
    setLoading(false);
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert(t.titleRequired);
      return;
    }
    await addNote({ title, body });
    resetTitle();
    resetBody();
    fetchNotes();
  };

  const handleDelete = async (id) => {
    if (confirm(t.confirmDelete)) {
      await deleteNote(id);
      fetchNotes();
    }
  };

  const displayedNotes = activeTab === 'active' ? notes : archivedNotes;

  return (
    <div className={`home-page ${theme}`}>
      <header className="header">
        <h1>{t.appTitle}</h1>
        <div className="header-actions">
          <button className="icon-btn lang-btn" onClick={toggleLang}>
            {t.langBtn}
          </button>
          <button className="icon-btn" onClick={toggleTheme}>
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button className="logout-btn" onClick={onLogout}>{t.logout}</button>
        </div>
      </header>

      <div className="user-bar">
        {t.hello} <strong>{user.name}</strong>
      </div>

      <main className="main-content">
        <form className="add-note-form" onSubmit={handleAddNote}>
          <h2>{t.addNote}</h2>
          <input
            type="text"
            placeholder={t.titlePlaceholder}
            value={title}
            onChange={onTitleChange}
            maxLength="50"
            required
          />
          <textarea
            placeholder={t.bodyPlaceholder}
            value={body}
            onChange={onBodyChange}
            rows="4"
          />
          <button type="submit">{t.addBtn}</button>
        </form>

        <div className="notes-section">
          <div className="tabs">
            <button
              className={`tab-btn ${activeTab === 'active' ? 'active' : ''}`}
              onClick={() => setActiveTab('active')}
            >
              {t.notesList}
            </button>
            <button
              className={`tab-btn ${activeTab === 'archived' ? 'active' : ''}`}
              onClick={() => setActiveTab('archived')}
            >
              {t.archivedList}
            </button>
          </div>

          {loading ? (
            <div className="loading-inline">
              <div className="spinner" />
            </div>
          ) : displayedNotes.length === 0 ? (
            <p className="no-notes">
              {activeTab === 'active' ? t.noNotes : t.noArchived}
            </p>
          ) : (
            <div className="notes-grid">
              {displayedNotes.map((note) => (
                <div key={note.id} className="note-card">
                  <div className="note-card-body" onClick={() => navigate(`/notes/${note.id}`)}>
                    <h3>{note.title}</h3>
                    <p className="note-date">
                      {new Date(note.createdAt).toLocaleDateString('id-ID')}
                    </p>
                    <p className="note-preview">{note.body}</p>
                  </div>
                  <div className="note-card-actions">
                    <button className="btn-view" onClick={() => navigate(`/notes/${note.id}`)}>
                      {t.view}
                    </button>
                    <button className="btn-delete" onClick={() => handleDelete(note.id)}>
                      {t.delete}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
