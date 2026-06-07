"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Switch } from "@/components/ui/switch";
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
        <div className="flex items-center gap-2">
          <SunIcon size={16} className="text-zinc-500 dark:text-zinc-400" />
          <Switch
            checked={theme === "dark"}
            onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
          />
          <MoonIcon size={16} className="text-zinc-500 dark:text-zinc-400" />
        </div>
      </div>
    </header>
  );
}
