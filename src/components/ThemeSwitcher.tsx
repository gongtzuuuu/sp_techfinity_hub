import { Moon, Sun } from 'lucide-react';
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

export const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const Icon = theme === 'light' ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex w-16 shrink-0 items-center justify-center rounded-2xl shadow-lg transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <Icon className="size-6" />
    </button>
  );
};
