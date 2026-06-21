import { getWeatherLocation } from '../lib/weatherInfo';
import type { SearchRecord } from '../types/weather';
import { WeatherHistoryRow } from './WeatherHistoryRow';

type WeatherHistoryProps = {
  history: SearchRecord[];
  onHistorySearch: (record: SearchRecord) => Promise<void>;
  onHistoryDelete: (id: string) => void;
};

export const WeatherHistory = ({
  history,
  onHistorySearch,
  onHistoryDelete,
}: WeatherHistoryProps) => {
  const renderHistory = () => {
    if (history.length === 0) {
      return <div>No history found</div>;
    }

    return (
      <>
        {history.map((record) => (
          <WeatherHistoryRow
            key={record.id}
            location={getWeatherLocation(record.city, record.country)}
            timestamp={record.timestamp}
            onSearch={() => onHistorySearch(record)}
            onDelete={() => onHistoryDelete(record.id)}
          />
        ))}
      </>
    );
  };

  return (
    <div className="flex flex-col gap-4 rounded-3xl shadow-xl p-5 lg:p-7">
      <h3 className="text-md font-semibold">Search History</h3>
      <ul className="flex flex-col gap-2">{renderHistory()}</ul>
    </div>
  );
};
