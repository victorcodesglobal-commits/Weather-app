"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import {
  Droplets,
  Wind,
  Thermometer,
  Gauge,
  Eye,
  Sunrise,
  Sunset,
  ArrowUpDown,
} from "lucide-react";

interface WeatherDetailsProps {
  weather: any;
}

export default function WeatherDetails({
  weather,
}: WeatherDetailsProps) {
  const details = [
    {
      title: "Feels Like",
      value: `${Math.round(weather.main.feels_like)}°C`,
      icon: <Thermometer className="w-8 h-8" />,
    },
    {
      title: "Humidity",
      value: `${weather.main.humidity}%`,
      icon: <Droplets className="w-8 h-8" />,
    },
    {
      title: "Wind Speed",
      value: `${weather.wind.speed} m/s`,
      icon: <Wind className="w-8 h-8" />,
    },
    {
      title: "Pressure",
      value: `${weather.main.pressure} hPa`,
      icon: <Gauge className="w-8 h-8" />,
    },
    {
      title: "Visibility",
      value: `${weather.visibility / 1000} km`,
      icon: <Eye className="w-8 h-8" />,
    },
    {
      title: "Sunrise",
      value: new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      icon: <Sunrise className="w-8 h-8" />,
    },
    {
      title: "Sunset",
      value: new Date(weather.sys.sunset * 1000).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      icon: <Sunset className="w-8 h-8" />,
    },
    {
      title: "Min / Max",
      value: `${Math.round(weather.main.temp_min)}° / ${Math.round(
        weather.main.temp_max
      )}°`,
      icon: <ArrowUpDown className="w-8 h-8" />,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {details.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: index * 0.08,
            duration: 0.4,
          }}
        >
          <Card className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300 p-5 text-white h-full">

            <div className="flex flex-col items-center">

              <div className="mb-4 text-sky-300">
                {item.icon}
              </div>

              <p className="text-sm text-white/70">
                {item.title}
              </p>

              <h3 className="text-xl font-bold mt-2 text-center">
                {item.value}
              </h3>

            </div>

          </Card>
        </motion.div>
      ))}
    </div>
  );
}