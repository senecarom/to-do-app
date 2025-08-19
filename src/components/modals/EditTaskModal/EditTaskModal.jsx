import React, { useState, useEffect } from 'react';
import { useTasks } from '../../../context/TaskContext';
import { useLanguage } from '../../../context/LanguageContext';
import { FaTimes } from 'react-icons/fa';
import styles from './EditTaskModal.module.css';
import translations from '../../../utils/translations';
import { toast } from 'react-toastify';

const EditTaskModal = ({ task, isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const { dispatch } = useTasks();
  const { language } = useLanguage();
  const t = translations[language];
  
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
    }
  }, [task]);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      toast.error(t.titleRequired);
      return;
    }
    
    dispatch({
      type: 'EDIT_TASK',
      payload: { 
        id: task.id, 
        title, 
        description 
      }
    });
    
    toast.success(t.taskUpdated);
    onClose();
  };
  
  if (!isOpen || !task) return null;
  
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <button 
          className={styles.closeButton} 
          onClick={onClose}
          aria-label={t.cancel}
        >
          <FaTimes />
        </button>
        
        <h2 className={styles.modalTitle}>{t.editTask}</h2>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="editTitle" className={styles.label}>
              {t.title}
            </label>
            <input
              id="editTitle"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={styles.input}
            />
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="editDescription" className={styles.label}>
              {t.description}
            </label>
            <textarea
              id="editDescription"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={styles.textarea}
              rows="4"
            />
          </div>
          
          <div className={styles.buttonGroup}>
            <button 
              type="button" 
              className={`${styles.button} ${styles.cancelButton}`}
              onClick={onClose}
            >
              {t.cancel}
            </button>
            <button 
              type="submit" 
              className={`${styles.button} ${styles.saveButton}`}
            >
              {t.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTaskModal;