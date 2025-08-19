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
  // AddTaskModal için state
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false); // useState() şeklinde kullanıldı

  // EditTaskModal için useModal hook'unu kullan
  const { isOpen: isEditModalOpen, itemToEdit: taskToEdit, openModal: openEditModal, closeModal: closeEditModal } = useModal();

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
          onEditTask={openEditModal}
        />

        <TaskColumn
          title={t.completed}
          tasks={tomorrowTasks}
          columnId="completed"
          onEditTask={openEditModal}
        />
      </div>

      <FloatingButton onClick={() => setIsAddTaskModalOpen(true)} />

      <AddTaskModal
        isOpen={isAddTaskModalOpen}
        onClose={() => setIsAddTaskModalOpen(false)}
      />

      <EditTaskModal
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
        task={taskToEdit}
      />
    </div>
  );
};

export default Tomorrow;
