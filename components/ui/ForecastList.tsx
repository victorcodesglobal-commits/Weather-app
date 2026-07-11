"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

interface ForecastListProps {
  forecast: any;
}

export default function ForecastList({
  forecast,
}: ForecastListProps) {
  const dailyForecast = forecast.list.filter((item: any) =>
    item.dt_txt.includes("12:00:00")
  );

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
      {dailyForecast.slice(0, 5).map((day: any, index: number) => (
        <motion.div
          key={day.dt}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: index * 0.1,
          }}
        >
          <Card className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 p-6 text-center text-white h-full">

            <h3 className="text-lg font-semibold">
              {new Date(day.dt_txt).toLocaleDateString("en-US", {
                weekday: "long",
              })}
            </h3>

            <p className="text-sm text-white/70 mb-3">
              {new Date(day.dt_txt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </p>

            <img
              src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@4x.png`}
              alt={day.weather[0].description}
              className="w-24 h-24 mx-auto"
            />

            <h2 className="text-4xl font-bold mt-2">
              {Math.round(day.main.temp)}°
            </h2>

            <p className="capitalize text-white/80 mt-2">
              {day.weather[0].description}
            </p>

            <div className="mt-4 flex justify-between text-sm text-white/70">
              <span>
                H: {Math.round(day.main.temp_max)}°
              </span>

              <span>
                L: {Math.round(day.main.temp_min)}°
              </span>
            </div>

          </Card>
        </motion.div>
      ))}
    </div>
  );
}