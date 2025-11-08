import React, { createContext, useState, useEffect, useContext } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [enabled, setEnabled] = useState(false);
  const [userChanged, setUserChanged] = useState(false);

  // أول مرة: تحديد الثيم من النظام أو localStorage
  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme ? savedTheme === "dark" : prefersDark;

    setEnabled(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  // تحديث الثيم لما المستخدم يغير
  useEffect(() => {
    if (!userChanged) return;

    if (enabled) {
      localStorage.setItem("theme", "dark");
      document.documentElement.classList.add("dark");
    } else {
      localStorage.setItem("theme", "light");
      document.documentElement.classList.remove("dark");
    }
  }, [enabled, userChanged]);

  const toggleTheme = (value) => {
    setEnabled(value);
    setUserChanged(true);
  };

  return (
    <ThemeContext.Provider value={{ enabled, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Hook صغير لاستخدام الثيم بسهولة
export const useTheme = () => useContext(ThemeContext);
