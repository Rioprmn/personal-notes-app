import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/network-data';
import { ThemeContext } from '../contexts/ThemeContext.jsx';
import { LanguageContext } from '../contexts/LanguageContext.jsx';

export default function NoteDetailPage() {
  const { id: noteId } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const { theme } = useContext(ThemeContext);
  const { t } = useContext(LanguageContext);

  useEffect(() => {
    fetchNote();
  }, [noteId]);

  const fetchNote = async () => {
    setLoading(true);
    const { data } = await getNote(noteId);
    setNote(data);
    setLoading(false);
  };

  const handleDelete = async () => {
    if (confirm(t.confirmDelete)) {
      await deleteNote(noteId);
      navigate('/');
    }
  };

  const handleArchiveToggle = async () => {
    if (note.archived) {
      await unarchiveNote(noteId);
    } else {
      await archiveNote(noteId);
    }
    fetchNote();
  };

  if (loading) {
    return (
      <div className={`detail-page ${theme}`}>
        <div className="loading-inline"><div className="spinner" /></div>
      </div>
    );
  }

  if (!note) {
    return (
      <div className={`detail-page ${theme}`}>
        <button className="btn-back" onClick={() => navigate('/')}>{t.back}</button>
        <p className="no-notes">{t.noteNotFound}</p>
      </div>
    );
  }

  return (
    <div className={`detail-page ${theme}`}>
      <button className="btn-back" onClick={() => navigate('/')}>{t.back}</button>

      <div className="detail-content">
        <h1>{note.title}</h1>
        <p className="note-date">{new Date(note.createdAt).toLocaleString('id-ID')}</p>
        <p className="detail-body">{note.body}</p>
      </div>

      <div className="detail-actions">
        <button className="btn-archive" onClick={handleArchiveToggle}>
          {note.archived ? t.unarchive : t.archive}
        </button>
        <button className="btn-delete" onClick={handleDelete}>
          {t.deleteNote}
        </button>
      </div>
    </div>
  );
}
