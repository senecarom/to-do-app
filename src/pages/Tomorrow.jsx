// src/pages/Tomorrow.jsx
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

const Tomorrow = () => {
  const {
    isAddModalOpen,
    openAddModal,
    closeAddModal,
    isEditModalOpen,
    closeEditModal,
    editModalData,
  } = useModalContext();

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
        />

        <TaskColumn
          title={t.completed}
          tasks={tomorrowTasks}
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

export default Tomorrow;
