export const getToday = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

export const getTomorrow = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
};

export const getThisWeekRange = () => {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 = Sunday, 1 = Monday, etc.
  
  // Haftanın ilk günü (Pazartesi)
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
  
  // Haftanın son günü (Pazar)
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  
  return [
    weekStart.toISOString().split('T')[0],
    weekEnd.toISOString().split('T')[0]
  ];
};

export const getThisMonthRange = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  
  // Ayın ilk günü
  const monthStart = new Date(year, month, 1);
  
  // Ayın son günü
  const monthEnd = new Date(year, month + 1, 0);
  
  return [
    monthStart.toISOString().split('T')[0],
    monthEnd.toISOString().split('T')[0]
  ];
};

export const formatDate = (dateString) => {
  const options = { day: 'numeric', month: 'long', year: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};



// Güncellenen fonksiyon: İçinde bulunulan ayın son gününü döndürür
export const getLastDayOfCurrentMonth = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // 0-indexed

  // Ayın son gününü almak için sonraki ayın 0. gününü kullanırız
  const lastDay = new Date(year, month + 1, 0);

  // Tarihi manuel olarak YYYY-MM-DD formatına dönüştür
  const day = String(lastDay.getDate()).padStart(2, '0');
  const mon = String(lastDay.getMonth() + 1).padStart(2, '0'); // Ay 0-indexed olduğu için 1 ekle
  return `${year}-${mon}-${day}`;
};

