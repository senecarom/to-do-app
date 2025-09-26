// src/pages/ThisWeek.jsx
import React from 'react';
import TaskColumn from '../components/TaskColumn/TaskColumn';
import PageTitle from '../components/UI/PageTitle';
import FloatingButton from '../components/UI/FloatingButton';
import AddTaskModal from '../components/modals/AddTaskModal/AddTaskModal';
import EditTaskModal from '../components/modals/EditTaskModal/EditTaskModal';
import { useDateFilter } from '../hooks/useDateFilter';
import { useLanguage } from '../context/LanguageContext';
import { useModalContext } from '../context/ModalContext';
import translations from '../utils/translations';

const ThisWeek = () => {
  const {
    isAddModalOpen,
    openAddModal,
    closeAddModal,
    isEditModalOpen,
    closeEditModal,
    editModalData,
  } = useModalContext();

  const weekTasks = useDateFilter('this-week');
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="container">
      <PageTitle />

      <div className="columns-container">
        <TaskColumn
          title={t.tasks}
          tasks={weekTasks}
          columnId="tasks"
        />

        <TaskColumn
          title={t.completed}
          tasks={weekTasks}
          columnId="completed"
        />
      </div>

      <FloatingButton onClick={openAddModal} />

      <AddTaskModal
        isOpen={isAddModalOpen}
        onClose={closeAddModal}
      />

      <EditTaskModal
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
        task={editModalData}
      />
    </div>
  );
};

export default ThisWeek;
