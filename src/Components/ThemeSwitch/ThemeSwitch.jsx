import React, { useContext } from "react";
import { Switch } from "@headlessui/react";
import { SunIcon, MoonIcon, CloudIcon, SparklesIcon } from "@heroicons/react/24/solid";
import { useTheme } from "../../Context/ThemeContext";

export default function ThemeSwitch() {
  const { enabled, toggleTheme } = useTheme();

  return (
    <Switch
      checked={enabled}
      onChange={toggleTheme}
      className={`group relative inline-flex h-6 w-16 shrink-0 cursor-pointer rounded-full border-2 border-transparent 
        transition-colors duration-300 ease-in-out 
        ${enabled ? "bg-blue-900" : "bg-sky-300"}`}
    >
      <span className="sr-only">Toggle theme</span>

      {!enabled && (
        <span className="absolute inset-0 flex items-center justify-around px-1">
          <CloudIcon className="h-4 w-4 text-white opacity-90" />
          <CloudIcon className="h-4 w-4 text-white opacity-60" />
        </span>
      )}
      {enabled && (
        <span className="absolute inset-0 flex items-center justify-around px-1">
          <SparklesIcon className="h-4 w-4 text-yellow-200 opacity-90" />
          <SparklesIcon className="h-4 w-4 text-yellow-300 opacity-70" />
        </span>
      )}

      <span
        aria-hidden="true"
        className={`relative z-10 inline-flex items-center justify-center h-5 w-5 transform rounded-full bg-white shadow-sm ring-0
          transition duration-300 ease-in-out
          ${enabled ? "translate-x-10" : "translate-x-0"}`}
      >
        {enabled ? (
          <MoonIcon className="h-4 w-4 text-blue-600" />
        ) : (
          <SunIcon className="h-4 w-4 text-yellow-500" />
        )}
      </span>
    </Switch>
  );
}
