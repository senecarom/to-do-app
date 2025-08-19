export const colorPalette = [
  '#ffffff', // Beyaz (varsayılan)
  '#f0f9ff', // Açık mavi
  '#f0fff4', // Açık yeşil
  '#fffaf0', // Açık turuncu
  '#f8f0ff'  // Açık mor
];

export const getColorName = (hex) => {
  const colors = {
    '#ffffff': 'Beyaz',
    '#f0f9ff': 'Mavi',
    '#f0fff4': 'Yeşil',
    '#fffaf0': 'Turuncu',
    '#f8f0ff': 'Mor'
  };
  
  return colors[hex] || 'Varsayılan';
};