"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import SearchBar from "@/components/ui/SearchBar";
import CurrentWeather from "@/components/ui/CurrentWeather";
import WeatherDetails from "@/components/ui/WeatherDetails";
import ForecastList from "@/components/ui/ForecastList";

import {
  getCurrentWeather,
  getForecast,
  getWeatherByCoordinates,
  getForecastByCoordinates,
} from "@/services/weatherService";

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [forecast, setForecast] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Greeting
  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "☀️ Good Morning!";
    if (hour < 18) return "🌤️ Good Afternoon!";
    return "🌙 Good Evening!";
  };

  // Weather message
  const getWeatherMessage = () => {
    if (!weather)
      return "Accurate weather forecasts for every city, anytime, anywhere.";

    switch (weather.weather[0].main.toLowerCase()) {
      case "clear":
        return "☀️ Perfect weather to enjoy the outdoors.";

      case "clouds":
        return "☁️ A calm cloudy day ahead.";

      case "rain":
        return "🌧️ Don't forget your umbrella today.";

      case "snow":
        return "❄️ Stay warm and stay safe.";

      case "thunderstorm":
        return "⛈️ Better stay indoors today.";

      default:
        return "🌍 Live weather updates from around the world.";
    }
  };

  // Dynamic background
  const getBackground = () => {
    if (!weather)
      return "from-sky-500 via-blue-600 to-indigo-900";

    switch (weather.weather[0].main.toLowerCase()) {
      case "clear":
        return "from-sky-400 via-blue-500 to-cyan-600";

      case "clouds":
        return "from-slate-500 via-slate-700 to-slate-900";

      case "rain":
      case "drizzle":
        return "from-gray-700 via-blue-800 to-slate-900";

      case "thunderstorm":
        return "from-gray-900 via-purple-900 to-black";

      case "snow":
        return "from-slate-100 via-slate-300 to-gray-400";

      default:
        return "from-sky-500 via-blue-600 to-indigo-900";
    }
  };

  // Search city
  const handleSearch = async () => {
    if (!city.trim()) return;

    try {
      setLoading(true);
      setError("");

      const weatherData = await getCurrentWeather(city);
      const forecastData = await getForecast(city);

      setWeather(weatherData);
      setForecast(forecastData);

      setCity("");
    } catch {
      setError("City not found. Please try another location.");
    } finally {
      setLoading(false);
    }
  };

  // Current location
  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          setLoading(true);
          setError("");

          const { latitude, longitude } = position.coords;

          const weatherData = await getWeatherByCoordinates(
            latitude,
            longitude
          );

          const forecastData = await getForecastByCoordinates(
            latitude,
            longitude
          );

          setWeather(weatherData);
          setForecast(forecastData);
        } catch (error) {
          console.error(error);
          setError("Unable to fetch weather for your location.");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location permission denied.");
      }
    );
  };

  // Load current location on startup
  useEffect(() => {
    handleCurrentLocation();
  }, []);

  return (
    <main
      className={`min-h-screen bg-gradient-to-br ${getBackground()} transition-all duration-700`}
    >
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-6 py-10"
      >
        {/* Header */}

        <div className="text-center mb-10">
          <h1 className="text-6xl font-black text-white">
            ☁️ Vic-Cast
          </h1>

          <p className="text-2xl font-semibold text-white mt-4">
            {getGreeting()}
          </p>

          <p className="text-white/80 text-lg mt-3">
            Real-Time Weather Dashboard
          </p>

          <p className="text-white/70 mt-3 max-w-2xl mx-auto">
            {getWeatherMessage()}
          </p>
        </div>

        {/* Search */}

        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={handleSearch}
          onLocation={handleCurrentLocation}
        />

        {/* Loading */}

        {loading && (
          <div className="flex justify-center py-10">
            <div className="w-14 h-14 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {/* Error */}

        {error && (
          <div className="mt-6 bg-red-500/20 border border-red-300 rounded-2xl p-4 text-center text-white">
            {error}
          </div>
        )}

        {/* Weather */}

        {weather && (
          <>
            <div className="grid lg:grid-cols-2 gap-8 mt-10">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <CurrentWeather weather={weather} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <WeatherDetails weather={weather} />
              </motion.div>
            </div>

            <motion.div
              className="mt-16"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-white text-4xl font-bold text-center mb-8">
                5-Day Forecast
              </h2>

              <ForecastList forecast={forecast} />
            </motion.div>
          </>
        )}

        {/* Footer */}

        <footer className="mt-20 border-t border-white/20 pt-8 text-center text-white/70">

          <h3 className="text-xl font-bold">
            ☁️ Vic-Cast Weather Dashboard
          </h3>

          <p className="mt-3">
            Powered by OpenWeather API
          </p>

          <p className="mt-2 text-sm">
            Built with Next.js • Tailwind CSS • Framer Motion
          </p>

          <p className="mt-6 text-xs opacity-70">
            © 2026 Vic-Cast. All Rights Reserved.
          </p>

        </footer>
      </motion.div>
    </main>
  );
}