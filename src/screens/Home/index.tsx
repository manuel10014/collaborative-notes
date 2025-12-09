import React, { useEffect, useState, useCallback } from 'react';
import { FiAlertCircle, FiRefreshCw } from 'react-icons/fi'; 
import { storageAPI } from '../../services'; 
import NoteCard from '../../components/Card'; 
import type { Note } from '../../interfaces/api';
import styles from './Home.module.css';
import { toast } from 'react-toastify';

interface HomeScreenProps {
  onNavigateToEditor: (noteId?: string) => void; 
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigateToEditor }) => {
  const [notes, setNotes] = useState<Note[]>([]); 
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await storageAPI.find();      
      const sorted = [...data].sort((a: Note, b: Note) => b.updatedAt - a.updatedAt);
      setNotes(sorted);
    } catch {
      setError('Failed to load notes. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'collaborative_notes_app') {
        fetchNotes(); 
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleDelete = useCallback(async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;
    
    setNotes(prevNotes => prevNotes.filter(n => n.id !== id));

    try {
      await storageAPI.delete(id); 
    } catch {
      toast.error('Failed to delete');
      fetchNotes();
    }
  }, []);

  const handleEdit = useCallback((note: Note) => {
    onNavigateToEditor(note.id);
  }, [onNavigateToEditor]);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>My Notes</h1>
        <button className={styles.newButton} onClick={() => onNavigateToEditor()}>
          + New Note
        </button>
      </header>
      {loading ? (
        <div className={styles.grid}>
          {[...Array(8)].map((_, index) => (
            <div key={index} className={styles.skeletonCard} />
          ))}
        </div>
      ) : error ? (
        <div className={styles.errorContainer}>
          <div className={styles.errorIcon}>
            <FiAlertCircle />
          </div>
          <h3>Oops! Something went wrong</h3>
          <p style={{marginBottom: 20}}>{error}</p>
          <button className={styles.retryBtn} onClick={fetchNotes}>
            <FiRefreshCw style={{ marginRight: 8, verticalAlign: 'middle' }} /> 
            Try Again
          </button>
        </div>
      ) : notes.length === 0 ? (
        <div className={styles.empty}>
          <p>No notes yet. Create your first one!</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onDelete={handleDelete} 
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
};