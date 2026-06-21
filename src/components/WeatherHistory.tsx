import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { getWeatherLocation } from '../lib/weatherInfo';
import { weatherStyles } from '../styles/weather';
import type { SearchRecord } from '../types/weather';
import { WeatherHistoryRow } from './WeatherHistoryRow';
import { twMerge } from 'tailwind-merge';

type WeatherHistoryProps = {
  history: SearchRecord[];
  onHistorySearch: (city: string, country: string) => Promise<void>;
  onHistoryDelete: (id: string) => void;
};

export const WeatherHistory = ({
  history,
  onHistorySearch,
  onHistoryDelete,
}: WeatherHistoryProps) => {
  const { theme } = useContext(ThemeContext);

  const renderHistory = () => {
    if (history.length === 0) {
      return (
        <div className={twMerge(weatherStyles.text({ theme }), 'text-center')}>
          No history found
        </div>
      );
    }

    return (
      <>
        <h3 className={weatherStyles.title({ theme })}>Search History</h3>
        <ul className="flex flex-col gap-2">
          {history.map((record) => (
            <WeatherHistoryRow
              key={record.id}
              location={getWeatherLocation(record.city, record.country)}
              timestamp={record.timestamp}
              onSearch={() => onHistorySearch(record.city, record.country)}
              onDelete={() => onHistoryDelete(record.id)}
            />
          ))}
        </ul>
      </>
    );
  };

  return (
    <div
      className={twMerge(weatherStyles.background({ theme }), 'flex-col gap-4')}
    >
      {renderHistory()}
    </div>
  );
};
