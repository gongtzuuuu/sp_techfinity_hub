export const getWeatherLocation = (name: string, country: string) => {
  return `${name}, ${country}`;
};

export const getWeatherTime = (timestamp: number) => {
  const date = new Date(timestamp * 1000);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const period = hours >= 12 ? 'pm' : 'am';
  const hour12 = String(hours % 12 || 12).padStart(2, '0');
  return `${day}-${month}-${year} ${hour12}:${minutes}${period}`;
};
