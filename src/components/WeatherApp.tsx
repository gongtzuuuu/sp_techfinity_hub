import { useCallback, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { useHistory } from '../hooks/useHistory';
import { useWeather } from '../hooks/useWeather';
import type { SearchRecord } from '../types/weather';
import { SearchBar } from './SearchBar';
import { ThemeSwitcher } from './ThemeSwitcher';
import { WeatherInfo } from './WeatherInfo';
import { WeatherHistory } from './WeatherHistory';

export const WeatherApp = () => {
  const { theme } = useContext(ThemeContext);

  const { history, addRecord, deleteRecord } = useHistory();

  const {
    searchBar,
    onCitySearchChange,
    onCountrySearchChange,
    data,
    loading,
    error,
    fetchWeather,
    handleSearch,
  } = useWeather({ addRecord });

  const handleHistorySearch = useCallback(
    async (record: SearchRecord) => {
      await fetchWeather(record.city, record.country);
    },
    [fetchWeather],
  );

  return (
    <main className="w-full">
      <div className="mx-auto flex min-h-dvh max-w-[700px] flex-col px-4 py-6 gap-6 lg:px-0">
        <div className="flex item justify-between gap-3">
          <SearchBar
            searchBar={searchBar}
            onCitySearchChange={onCitySearchChange}
            onCountrySearchChange={onCountrySearchChange}
            onSearch={handleSearch}
          />
          <ThemeSwitcher />
        </div>
        <WeatherInfo data={data} loading={loading} error={error} />
        <WeatherHistory
          history={history}
          onHistorySearch={handleHistorySearch}
          onHistoryDelete={deleteRecord}
        />
      </div>
      <img
        src={
          theme === 'light'
            ? '../../src/assets/bg-light.png'
            : '../../src/assets/bg-dark.png'
        }
        alt="background"
        className="w-full h-full object-cover absolute top-0 left-0 z-[-1]"
      />
    </main>
  );
};
