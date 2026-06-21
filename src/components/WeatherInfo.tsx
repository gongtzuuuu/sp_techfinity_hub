import { getWeatherLocation, getWeatherTime } from '../lib/weatherInfo';
import type { WeatherData } from '../types/weather';

type WeatherInfoProps = {
  data: WeatherData | null;
  loading: boolean;
  error: string | null;
};

export const WeatherInfo = ({ data, loading, error }: WeatherInfoProps) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 shadow-xl rounded-3xl">
        <div className="size-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center gap-2 py-16 text-center shadow-xl rounded-3xl">
        <p className="font-medium text-red-500">{error}</p>
        <p className="text-sm text-gray-400">
          Please try a different city or country code.
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center gap-2 py-16 text-center shadow-xl rounded-3xl">
        <p className="text-gray-400">
          Enter a city name above and press search.
        </p>
      </div>
    );
  }

  const { name, sys, main, weather, dt } = data;
  const condition = weather[0];

  const time = getWeatherTime(dt);
  const temperature = `${Math.round(main.temp)}\u00B0`;
  const temperatureRange = `H:${Math.round(main.temp_max)}\u00B0  L:${Math.round(main.temp_min)}\u00B0`;
  const location = getWeatherLocation(name, sys.country);
  const description = condition.description;
  const humidity = `Humidity: ${main.humidity}%`;

  return (
    <div className="relative mt-10 w-full justify-between items-end flex rounded-3xl shadow-xl p-5 lg:p-7">
      <div className="w-full flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-4">
          <h3 className="text-md font-semibold">Today's Weather</h3>
          <p className="text-8xl font-bold text-primary">{temperature}</p>
          <p className="text-lg font-medium text-glass-foreground">
            {temperatureRange}
          </p>
        </div>
        <div className="flex lg:w-full text-lg justify-between">
          <p className="font-semibold">{location}</p>
          <p className="hidden lg:block">{time}</p>
          <p className="hidden lg:block">{humidity}</p>
          <p className="hidden lg:block capitalize">{description}</p>
        </div>
      </div>
      <div className="w-full flex flex-col items-end gap-2 lg:hidden">
        <p className="capitalize text-glass-foreground">{description}</p>
        <p>{humidity}</p>
        <p>{time}</p>
      </div>
      <div className=" absolute -top-[40px] right-0">
        <img
          src="../../src/assets/weather.png"
          alt={description}
          className="size-[157px] lg:size-[250px] self-center sm:self-end"
        />
      </div>
    </div>
  );
};
