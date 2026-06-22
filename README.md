# Weather App

A responsive weather application built with React, TypeScript, Tailwind CSS, and Vite. Search for current weather conditions by city and country, view your search history, and switch between light and dark themes.

---

## Features

- **Live weather data** - fetches current weather data from the [OpenWeatherMap API](https://openweathermap.org/api) including temperature, humidity, high/low, etc.
- **Search by city and country** - country field is optional; searching by city alone is supported.
- **Search history** - every successful search is recorded; users can re-run or delete each records from the list.
- **Light / dark theme** - toggle between dark and light themes. There should be a better way to implement the feature with CSS.
- **Error handling** - user-friendly messages for invalid city names, missing API key, and network failures.

---

## Repository Structure

```
src/
├── assets/                     # Static images
├── components/                 # React UI components
│   ├── SearchBar.tsx
│   ├── ThemeSwitcher.tsx
│   ├── WeatherApp.tsx
│   ├── WeatherHistory.tsx
│   ├── WeatherHistoryRow.tsx
│   └── WeatherInfo.tsx
├── context/                    # React context for global theme state
│   ├── ThemeContext.ts
│   └── ThemeContextProvider.tsx
├── hooks/                      # Custom React hooks
│   ├── useHistory.ts
│   └── useWeather.ts
├── lib/                        # Utility functions
│   ├── utils.ts
│   └── weatherInfo.ts
├── mock/                       # Static seed data used during development
│   ├── history.ts
│   └── weather.ts
├── styles/                     # Shared Tailwind class string constants
│   ├── searchBar.ts
│   └── weather.ts
├── types/                      # TypeScript interfaces and type aliases
│   ├── searchBar.ts
│   └── weather.ts
└── App.tsx                     # Wraps the app in ThemeContextProvider and imports global CSS
```

---

## Development

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- An [OpenWeatherMap API key](https://home.openweathermap.org/api_keys) (free tier is sufficient)

### Set Up

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd sp_techfinity_hub
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure the API key**

   Copy the example env file and add your key:

   ```bash
   cp .env.example .env
   ```

   Then open `.env` and set:

   ```
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`.
