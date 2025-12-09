import { useState, useEffect, type FC } from 'react';
import { Editor as WyEditor, EditorProvider } from 'react-simple-wysiwyg';
import { toast } from 'react-toastify'; 
import { FiArrowLeft, FiSave, FiAlertTriangle, FiRefreshCw, FiUploadCloud } from 'react-icons/fi';
import { storageAPI } from '../../services'; 
import styles from './Editor.module.css'; 

interface EditorProps {
  noteId?: string;
  onGoBack: () => void;
}

export const Editor: FC<EditorProps> = ({ noteId, onGoBack }) => {
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [version, setVersion] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [conflictError, setConflictError] = useState<boolean>(false);

  useEffect(() => {
    if (noteId) {
      loadNote(noteId);
    }
  }, [noteId]);

  const loadNote = async (id: string) => {
    setIsLoading(true);
    try {
      const note = await storageAPI.findOne(id);
      if (note) {
        setTitle(note.title);
        setContent(note.content);
        setVersion(note.version);
      }
    } catch (error) {
      toast.error(`Error loading note, ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!title.trim()) {
      toast.warning('Please add a title first');
      return;
    }

    setIsLoading(true);
    setConflictError(false);

    try {
      if (noteId) {
        // We pass the current version to the backend to ensure optimistic locking
        const updatedNote = await storageAPI.update(noteId, { title, content }, version);
        setVersion(updatedNote.version);
        toast.success('Note updated!');
      } else {
        await storageAPI.create({ title, content });
        toast.success('New note created!');
        onGoBack();
      }
    } catch (error) {
      // Check for specific conflict error
      if (error instanceof Error && error.message.includes('CONFLICT')) {
        setConflictError(true);
        toast.error('Sync Conflict Detected!');
      } else {
        toast.error(`Error saving note: ${error}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleForceOverwrite = async () => {
    if (!noteId) return;
    try {
      const latestNote = await storageAPI.findOne(noteId);
      if (!latestNote) return;
      
      // latest version from DB to bypass the conflict check
      const updated = await storageAPI.update(noteId, { title, content }, latestNote.version);
      setVersion(updated.version);
      setConflictError(false);
      
      toast.info('Changes overwritten successfully');
    } catch (error) {
      toast.error(`Failed to overwrite: ${error}`);
    }
  };

  const handleReload = () => {
    if (noteId) {
      loadNote(noteId);
      setConflictError(false);
      toast.info('Reloaded latest version');
    }
  };

  function onEditorChange(e: { target: { value: string } }) {
    setContent(e.target.value);
  }

  if (isLoading && !title && !content) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className={styles.container}>
      
      <div className={styles.topBar}>
        <button onClick={onGoBack} className={styles.backBtn}>
          <FiArrowLeft /> Back to notes
        </button>
      </div>

      {conflictError && (
        <div className={styles.conflictBanner}>
          <div className={styles.conflictHeader}>
            <FiAlertTriangle size={24} />
            <span>Sync Conflict Detected</span>
          </div>
          <p style={{ margin: '0 0 10px 0' }}>
            Another user has modified this note in the background. What would you like to do?
          </p>
          
          <div className={styles.conflictActions}>
            <button onClick={handleReload} className={styles.secondaryBtn}>
              <FiRefreshCw /> Discard my changes
            </button>
            
            <button onClick={handleForceOverwrite} className={styles.dangerBtn}>
              <FiUploadCloud /> Force overwrite
            </button>
          </div>
        </div>
      )}

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Untitled"
        className={styles.titleInput}
        autoFocus
      />

      <div className={styles.editorWrapper}>
        <EditorProvider>
          <WyEditor 
            value={content} 
            onChange={onEditorChange}
            containerProps={{ 
              style: { 
                minHeight: '400px', 
                border: 'none', 
                outline: 'none',
                resize: 'none'
              } 
            }}
          />
        </EditorProvider>
      </div>

      <button 
        onClick={handleSave} 
        disabled={isLoading} 
        className={styles.saveButton}
      >
        <FiSave />
        {isLoading ? 'Saving...' : 'Save Note'}
      </button>
    </div>
  );
};