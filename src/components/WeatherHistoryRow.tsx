import { SearchIcon, TrashIcon } from 'lucide-react';
import { getWeatherTime } from '../lib/weatherInfo';
import { weatherStyles } from '../styles/weather';
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { twMerge } from 'tailwind-merge';

type WeatherHistoryRowProps = {
  location: string;
  timestamp: number;
  onSearch: () => void;
  onDelete: () => void;
};

export const WeatherHistoryRow = ({
  location,
  timestamp,
  onSearch,
  onDelete,
}: WeatherHistoryRowProps) => {
  const { theme } = useContext(ThemeContext);

  const formattedTime = getWeatherTime(timestamp);

  return (
    <li className={weatherStyles.rowBackground({ theme })}>
      <div className="w-full flex flex-col lg:flex-row justify-between gap-2">
        <p className={weatherStyles.title({ theme })}>{location}</p>
        <p className={twMerge(weatherStyles.timestamp({ theme }))}>
          {formattedTime}
        </p>
      </div>
      <span className="flex no-wrap gap-2">
        <button
          className={twMerge(weatherStyles.button({ theme }))}
          onClick={onSearch}
        >
          <SearchIcon className="size-4" aria-hidden="true" strokeWidth={2} />
        </button>
        <button
          className={twMerge(weatherStyles.button({ theme }))}
          onClick={onDelete}
        >
          <TrashIcon className="size-4" aria-hidden="true" strokeWidth={2} />
        </button>
      </span>
    </li>
  );
};
