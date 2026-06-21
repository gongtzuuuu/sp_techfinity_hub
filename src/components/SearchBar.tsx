import { type FormEvent } from 'react';
import { SearchIcon } from 'lucide-react';
import type { SearchBarFields } from '../types/searchBar';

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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(city, country);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex items-stretch gap-3">
      <div className="flex-1 rounded-2xl px-5 py-2.5 shadow-lg bg-white/20">
        <label
          htmlFor="city"
          className="block text-xs font-medium text-muted-foreground"
        >
          City
        </label>
        <input
          id="city"
          type="text"
          value={city}
          onChange={(event) => onCitySearchChange(event.target.value)}
          placeholder="Search a city"
          autoComplete="off"
          className="w-full bg-transparent outline-none placeholder:text-muted-foreground/70"
        />
      </div>
      <div className="flex-1 rounded-2xl px-5 py-2.5 shadow-lg bg-white/20">
        <label
          htmlFor="country"
          className="block text-xs font-medium text-muted-foreground"
        >
          Country
        </label>
        <input
          id="country"
          type="text"
          value={country}
          onChange={(event) => onCountrySearchChange(event.target.value)}
          placeholder="Search a country"
          autoComplete="off"
          className="w-full bg-transparent outline-none placeholder:text-muted-foreground/70"
        />
      </div>
      <button
        type="submit"
        aria-label="Search weather"
        className="flex w-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <SearchIcon className="size-6" aria-hidden="true" />
      </button>
    </form>
  );
};
