import { useContext, type FormEvent } from 'react';
import { SearchIcon } from 'lucide-react';
import type { SearchBarFields } from '../types/searchBar';
import { ThemeContext } from '../context/ThemeContext';
import { searchBarStyles } from '../styles/searchBar';

type SearchBarProps = {
  searchBar: SearchBarFields;
  onCitySearchChange: (value: SearchBarFields['city']) => void;
  onCountrySearchChange: (value: SearchBarFields['country']) => void;
  onSearch: (city: string, country: string) => void;
};

export const SearchBar = ({
  searchBar,
  onCitySearchChange,
  onCountrySearchChange,
  onSearch,
}: SearchBarProps) => {
  const { city, country } = searchBar;

  const { theme } = useContext(ThemeContext);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(city, country);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex items-stretch gap-3">
      <div className="flex-1 rounded-2xl px-5 py-2.5 shadow-lg bg-white/20">
        <label htmlFor="city" className={searchBarStyles.label({ theme })}>
          City
        </label>
        <input
          id="city"
          type="text"
          value={city}
          onChange={(event) => onCitySearchChange(event.target.value)}
          placeholder="Search a city"
          autoComplete="off"
          className={searchBarStyles.input({ theme })}
        />
      </div>
      <div className="flex-1 rounded-2xl px-5 py-2.5 shadow-lg bg-white/20">
        <label htmlFor="country" className={searchBarStyles.label({ theme })}>
          Country
        </label>
        <input
          id="country"
          type="text"
          value={country}
          onChange={(event) => onCountrySearchChange(event.target.value)}
          placeholder="Search a country"
          autoComplete="off"
          className={searchBarStyles.input({ theme })}
        />
      </div>
      <button
        type="submit"
        aria-label="Search weather"
        className={searchBarStyles.button({ theme })}
      >
        <SearchIcon className="size-6" aria-hidden="true" />
      </button>
    </form>
  );
};
