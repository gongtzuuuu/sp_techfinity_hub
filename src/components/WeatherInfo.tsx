import { useContext } from 'react';
import { getWeatherLocation, getWeatherTime } from '../lib/weatherInfo';
import type { WeatherData } from '../types/weather';
import { ThemeContext } from '../context/ThemeContext';
import { weatherStyles } from '../styles/weather';
import { twMerge } from 'tailwind-merge';

type WeatherInfoProps = {
  data: WeatherData | null;
  loading: boolean;
  error: string | null;
};

export const WeatherInfo = ({ data, loading, error }: WeatherInfoProps) => {
  const { theme } = useContext(ThemeContext);

  if (loading) {
    return (
      <div
        className={twMerge(
          weatherStyles.background({ theme }),
          'justify-center',
        )}
      >
        <div className="size-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div
        className={twMerge(
          weatherStyles.background({ theme }),
          'flex-col items-center gap-2',
        )}
      >
        <p className="font-medium text-red-600">{error}</p>
        <p className={weatherStyles.text({ theme })}>
          Please try a different city or country code.
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div
        className={twMerge(weatherStyles.background({ theme }), 'items-center')}
      >
        <p className={weatherStyles.text({ theme })}>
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
    <div
      className={twMerge(
        weatherStyles.background({ theme }),
        'relative mt-10 w-full justify-between items-end',
      )}
    >
      <div className="w-full flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-4">
          <h3 className={weatherStyles.title({ theme })}>Today's Weather</h3>
          <p className={weatherStyles.degree({ theme })}>{temperature}</p>
          <p className={weatherStyles.title({ theme })}>{temperatureRange}</p>
        </div>
        <div className="flex lg:w-full text-lg justify-between">
          <p
            className={twMerge(weatherStyles.text({ theme }), 'font-semibold')}
          >
            {location}
          </p>
          <p
            className={twMerge(
              weatherStyles.text({ theme }),
              'hidden lg:block',
            )}
          >
            {time}
          </p>
          <p
            className={twMerge(
              weatherStyles.text({ theme }),
              'hidden lg:block',
            )}
          >
            {humidity}
          </p>
          <p
            className={twMerge(
              weatherStyles.text({ theme }),
              'hidden lg:block capitalize',
            )}
          >
            {description}
          </p>
        </div>
      </div>
      <div className="w-full flex flex-col items-end gap-2 lg:hidden">
        <p className={twMerge(weatherStyles.text({ theme }), 'capitalize')}>
          {description}
        </p>
        <p className={twMerge(weatherStyles.text({ theme }))}>{humidity}</p>
        <p className={twMerge(weatherStyles.text({ theme }))}>{time}</p>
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
