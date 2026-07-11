import { Card } from "@/components/ui/card";
import { MapPin, Thermometer } from "lucide-react";

interface Props {
  weather: any;
}

export default function CurrentWeather({ weather }: Props) {
  return (
    <Card className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8 text-white">
      <div className="flex flex-col items-center">

        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
          alt={weather.weather[0].description}
          className="w-32 h-32"
        />

        <h1 className="text-7xl font-bold">
          {Math.round(weather.main.temp)}°
        </h1>

        <div className="flex items-center gap-2 mt-4">
          <MapPin size={18} />

          <h2 className="text-3xl font-semibold">
            {weather.name}, {weather.sys.country}
          </h2>
        </div>

        <p className="capitalize text-white/80 text-lg mt-2">
          {weather.weather[0].description}
        </p>

        <p className="text-white/70 mt-2">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>

        <div className="mt-6 flex items-center gap-2 bg-white/10 rounded-full px-5 py-2">

          <Thermometer size={18} />

          <span className="font-medium">
            Feels like {Math.round(weather.main.feels_like)}°
          </span>

        </div>

      </div>
    </Card>
  );
}