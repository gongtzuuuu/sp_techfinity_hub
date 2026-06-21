import { Moon, Sun } from 'lucide-react';
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { searchBarStyles } from '../styles/searchBar';

export const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const Icon = theme === 'light' ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={searchBarStyles.button({ theme })}
    >
      <Icon className="size-6" />
    </button>
  );
};
