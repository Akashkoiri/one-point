"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Switch } from "@nextui-org/react";
import { MoonIcon, SunIcon } from "lucide-react";

export function Header() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <header className="sticky top-0 z-50 w-full glass mb-8 border-b border-white/20 dark:border-white/5 shadow-sm overflow-hidden bg-white/50 dark:bg-[#18181b]/50">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-blue-500 dark:from-teal-300 dark:to-blue-300">
          OnePoint
        </h1>
        <Switch
          defaultSelected={theme === "dark"}
          size="lg"
          color="secondary"
          thumbIcon={({ isSelected, className }) =>
            isSelected ? (
              <MoonIcon className={className} size={16} />
            ) : (
              <SunIcon className={className} size={16} />
            )
          }
          onChange={(e) => setTheme(e.target.checked ? "dark" : "light")}
        >
          <span className="sr-only">Toggle Theme</span>
        </Switch>
      </div>
    </header>
  );
}
