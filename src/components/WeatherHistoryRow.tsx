import { SearchIcon, TrashIcon } from 'lucide-react';
import { getWeatherTime } from '../lib/weatherInfo';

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
  const formattedTime = getWeatherTime(timestamp);

  return (
    <li className="flex justify-between items-center border border-gray-200 rounded-2xl p-4 gap-2">
      <div className="w-full flex flex-col lg:flex-row justify-between gap-2">
        <p>{location}</p>
        <p className="text-sm lg:text-base">{formattedTime}</p>
      </div>
      <span className="flex no-wrap gap-2">
        <button
          className="flex size-[34px] items-center justify-center border border-gray-200 rounded-full"
          onClick={onSearch}
        >
          <SearchIcon className="size-4" aria-hidden="true" />
        </button>
        <button
          className="flex size-[34px] items-center justify-center border border-gray-200 rounded-full"
          onClick={onDelete}
        >
          <TrashIcon className="size-4" aria-hidden="true" />
        </button>
      </span>
    </li>
  );
};
