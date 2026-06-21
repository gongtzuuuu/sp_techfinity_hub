import type { WeatherData } from '../types/weather';

export const mockWeather: WeatherData = {
  name: 'London',
  sys: {
    country: 'GB',
    sunrise: 1620345600,
    sunset: 1620381600,
  },
  main: {
    temp: 20,
    feels_like: 20,
    temp_min: 18,
    temp_max: 22,
    humidity: 50,
    pressure: 1013,
  },
  weather: [
    {
      id: 800,
      main: 'Clear',
      description: 'clear sky',
      icon: '01d',
    },
  ],
  dt: 1620345600,
  cod: 200,
};
