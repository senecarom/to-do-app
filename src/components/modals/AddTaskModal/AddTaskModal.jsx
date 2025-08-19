import React, { useState } from 'react';
import { useTasks } from '../../../context/TaskContext';
import { useLanguage } from '../../../context/LanguageContext';
import { FaTimes } from 'react-icons/fa';
import styles from './AddTaskModal.module.css';
import translations from '../../../utils/translations';
import { toast } from 'react-toastify';

const AddTaskModal = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const { dispatch } = useTasks();
  const { language } = useLanguage();
  const t = translations[language];
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      toast.error(t.titleRequired);
      return;
    }
    
    dispatch({
      type: 'ADD_TASK',
      payload: { title, description }
    });
    
    toast.success(t.taskAdded);
    setTitle('');
    setDescription('');
    onClose();
  };
  
  if (!isOpen) return null;
  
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
        
        <h2 className={styles.modalTitle}>{t.addTask}</h2>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="title" className={styles.label}>
              {t.title}
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={styles.input}
              placeholder={t.newTaskTitle}
            />
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="description" className={styles.label}>
              {t.description}
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={styles.textarea}
              placeholder={t.newTaskDescription}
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

export default AddTaskModal;