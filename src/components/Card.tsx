import { memo } from 'react';
import { FiEdit3, FiTrash2 } from 'react-icons/fi';
import type { Note } from '../interfaces/api';
import styles from './Card.module.css';

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
  onEdit: (note: Note) => void;
}

const NoteCard = memo(({ note, onDelete, onEdit }: NoteCardProps) => {
  
  const stripHtml = (html: string) => {
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  const dateStr = new Date(note.updatedAt).toLocaleDateString('en-US', {
    month: 'short', 
    day: 'numeric',
    year: 'numeric' 
  });

  return (
    <div className={styles.card} onClick={() => onEdit(note)}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        
        <h3 className={styles.title} title={note.title}>
          {note.title}
        </h3>
        
        <p className={styles.preview}>
          {stripHtml(note.content) || <span style={{fontStyle: 'italic', opacity: 0.6}}>Empty note...</span>}
        </p>
      </div>

      <div className={styles.footer}>
        <span className={styles.date}>{dateStr}</span>
        
        <div className={styles.actions} onClick={(e) => e.stopPropagation()}>
          <button 
            onClick={() => onEdit(note)} 
            className={styles.iconBtn}
            title="Edit"
          >
            <FiEdit3 size={16} />
          </button>
          <button 
            onClick={() => onDelete(note.id)} 
            className={`${styles.iconBtn} ${styles.deleteBtn}`}
            title="Delete"
          >
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
});

export default memo(NoteCard);