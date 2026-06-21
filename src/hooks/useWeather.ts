import { useState, useCallback } from 'react';
import type { SearchRecord, WeatherData } from '../types/weather';
import type { SearchBarFields } from '../types/searchBar';
import { mockWeather } from '../mock/weather';

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

type WeatherState = {
  data: WeatherData | null;
  loading: boolean;
  error: string | null;
};

type UseWeatherProps = {
  addRecord: (record: SearchRecord) => void;
};

type UseWeather = WeatherState & {
  searchBar: SearchBarFields;
  onCitySearchChange: (value: SearchBarFields['city']) => void;
  onCountrySearchChange: (value: SearchBarFields['country']) => void;
  fetchWeather: (city: string, country: string) => Promise<WeatherData | null>;
  onSearchWeather: (searchCity: string, searchCountry: string) => Promise<void>;
  resetSearchBar: () => void;
};

export const useWeather = ({ addRecord }: UseWeatherProps): UseWeather => {
  const [searchBar, setSearchBar] = useState<SearchBarFields>({
    city: '',
    country: '',
  });

  const onCitySearchChange = (value: SearchBarFields['city']) => {
    setSearchBar((prev) => ({ ...prev, city: value }));
  };

  const onCountrySearchChange = (value: SearchBarFields['country']) => {
    setSearchBar((prev) => ({ ...prev, country: value }));
  };

  const resetSearchBar = () => {
    setSearchBar({ city: '', country: '' });
  };

  const [currentWeather, setCurrentWeather] = useState<WeatherState>({
    data: mockWeather,
    loading: false,
    error: null,
  });

  const fetchWeather = useCallback(
    async (city: string, country: string): Promise<WeatherData | null> => {
      const trimmedCity = city.trim();
      if (!trimmedCity) return null;

      const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

      if (!apiKey) {
        setCurrentWeather({
          data: null,
          loading: false,
          error:
            'API key is not configured. Add VITE_OPENWEATHER_API_KEY to your .env file.',
        });
        return null;
      }

      setCurrentWeather({ data: null, loading: true, error: null });

      try {
        const query = country.trim()
          ? `${trimmedCity},${country.trim()}`
          : trimmedCity;

        const response = await fetch(
          `${BASE_URL}?q=${encodeURIComponent(query)}&appid=${apiKey}&units=metric`,
        );

        const json = (await response.json()) as WeatherData & {
          message?: string;
        };

        if (!response.ok) {
          const raw = json.message ?? 'Failed to fetch weather data.';
          const message = raw.charAt(0).toUpperCase() + raw.slice(1);
          setCurrentWeather({ data: null, loading: false, error: message });
          return null;
        }

        setCurrentWeather({ data: json, loading: false, error: null });
        return json;
      } catch {
        setCurrentWeather({
          data: null,
          loading: false,
          error: 'Network error. Please check your connection and try again.',
        });
        return null;
      }
    },
    [],
  );

  const onSearchWeather = useCallback(
    async (searchCity: string, searchCountry: string) => {
      const result = await fetchWeather(searchCity, searchCountry);
      if (result) {
        const record: SearchRecord = {
          id: crypto.randomUUID(),
          city: result.name,
          country: result.sys.country,
          timestamp: result.dt,
        };
        addRecord(record);
      }
      resetSearchBar();
    },
    [fetchWeather, addRecord],
  );

  return {
    ...currentWeather,
    searchBar,
    onCitySearchChange,
    onCountrySearchChange,
    fetchWeather,
    onSearchWeather,
    resetSearchBar,
  };
};
