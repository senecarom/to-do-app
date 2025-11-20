import { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { 
  getToday, 
  getTomorrow, 
  getThisWeekRange, 
  getThisMonthRange 
} from '../utils/dateUtils';

// useDateFilter ismi yerine useFilterTasksByDate ismi daha uygun olur
export const useDateFilter = (period) => {
  const { tasks } = useContext(TaskContext);
  
  /*filterTasks isminde ayrı bir fonksiyon oluşturmaya gerek yok gereksiz
  onun yerine filterTasks'ın içine yazılanlar direkt useDateFilter fonksiyonunda 
  olması daha doğru hem chatgpt hem de gemini'a sordum ve daha doğru olur dediler
  */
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