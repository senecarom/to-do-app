// src/pages/Tomorrow.jsx
import React, { useState } from 'react'; // useState doğrudan import edildi
import TaskColumn from '../components/TaskColumn/TaskColumn';
import PageTitle from '../components/UI/PageTitle';
import FloatingButton from '../components/UI/FloatingButton';
import AddTaskModal from '../components/modals/AddTaskModal/AddTaskModal';
import EditTaskModal from '../components/modals/EditTaskModal/EditTaskModal';
import { useDateFilter } from '../hooks/useDateFilter';
import { useLanguage } from '../context/LanguageContext';
import { useModal } from '../hooks/useModal';
import translations from '../utils/translations';

const Tomorrow = () => {
  // 1. AddTaskModal için useModal hook'unu bir değişkene atıyoruz.
  const addModal = useModal();

  // 2. EditTaskModal için useModal hook'unu başka bir değişkene atıyoruz.
  const editModal = useModal();

  const tomorrowTasks = useDateFilter('tomorrow');
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="container">
      <PageTitle />

      <div className="columns-container">
        <TaskColumn
          title={t.tasks}
          tasks={tomorrowTasks}
          columnId="tasks"
          // Edit butonuna basıldığında editModal nesnesindeki openModal fonksiyonunu çağırıyoruz.
          onEditTask={editModal.openModal}
        />

        <TaskColumn
          title={t.completed}
          tasks={tomorrowTasks}
          columnId="completed"
          onEditTask={editModal.openModal}
        />
      </div>

      {/* Floating button artık 'addModal' nesnesi üzerinden openModal fonksiyonunu çağırıyor. */}
      <FloatingButton onClick={addModal.openModal} />

      {/* AddTaskModal, 'addModal' nesnesindeki state ve fonksiyonları prop olarak alıyor. */}
      <AddTaskModal
        isOpen={addModal.isOpen}
        onClose={addModal.closeModal}
      />

      {/* EditTaskModal, 'editModal' nesnesindeki state ve fonksiyonları prop olarak alıyor. */}
      <EditTaskModal
        isOpen={editModal.isOpen}
        onClose={editModal.closeModal}
        task={editModal.modalData}
      />
    </div>
  );
};

export default Tomorrow;
