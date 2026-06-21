export type WeatherCondition = {
  id: number;
  main: string;
  description: string;
  icon: string;
};

export type WeatherMain = {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  humidity: number;
  pressure: number;
};

export type WeatherSys = {
  country: string;
  sunrise: number;
  sunset: number;
};

export type WeatherData = {
  name: string;
  sys: WeatherSys;
  main: WeatherMain;
  weather: WeatherCondition[];
  dt: number;
  cod: number;
};

export type SearchRecord = {
  id: string;
  city: string;
  country: string;
  timestamp: number;
};
