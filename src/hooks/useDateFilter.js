import { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { 
  getToday, 
  getTomorrow, 
  getThisWeekRange, 
  getThisMonthRange 
} from '../utils/dateUtils';

export const useDateFilter = (period) => {
  const { tasks } = useContext(TaskContext);
  
  const filterTasks = () => {
    const today = getToday();
    const tomorrow = getTomorrow();
    
    switch (period) {
      case 'today':
        return tasks.filter(task => task.date === today);
        
      case 'tomorrow':
        return tasks.filter(task => task.date === tomorrow);
        
      case 'this-week':
        const [weekStart, weekEnd] = getThisWeekRange();
        return tasks.filter(task => 
          task.date >= weekStart && task.date <= weekEnd
        );
        
      case 'this-month':
        const [monthStart, monthEnd] = getThisMonthRange();
        return tasks.filter(task => 
          task.date >= monthStart && task.date <= monthEnd
        );
        
      default:
        return tasks;
    }
  };
  
  return filterTasks();
};