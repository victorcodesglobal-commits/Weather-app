"use client";

import { Search, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  city: string;
  setCity: (value: string) => void;
  onSearch: () => void;
  onLocation: () => void;
}

export default function SearchBar({
  city,
  setCity,
  onSearch,
  onLocation,
}: SearchBarProps) {
  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-5">

      <div className="flex flex-col md:flex-row gap-3">

        <div className="relative flex-1">

          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70"
            size={20}
          />

          <Input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSearch()}
            placeholder="Search any city in the world..."
            className="pl-12 h-14 rounded-2xl bg-white/15 border-white/20 text-white placeholder:text-white/60"
          />

        </div>

        <Button
          onClick={onSearch}
          className="h-14 rounded-2xl bg-sky-500 hover:bg-sky-600 px-8"
        >
          Search
        </Button>

        <Button
          onClick={onLocation}
          variant="secondary"
          className="h-14 rounded-2xl"
        >
          <MapPin className="mr-2 h-5 w-5" />
          My Location
        </Button>

      </div>

    </div>
  );
}