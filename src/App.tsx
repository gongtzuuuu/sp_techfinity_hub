import { WeatherApp } from './components/WeatherApp';
import { ThemeContextProvider } from './context/ThemeContextProvider';
import './App.css';
import './tailwind.css';

function App() {
  return (
    <ThemeContextProvider>
      <WeatherApp />
    </ThemeContextProvider>
  );
}

export default App;
