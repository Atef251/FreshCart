import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const Authcontext = createContext();

export default function AuthcontextProvider({ children }) {
  const [islogedin, setislogedin] = useState(!!localStorage.getItem("token"));
  const [userId, setuserId] = useState(null);

  useEffect(() => {
    if (localStorage.getItem("token")) {
      verifyUserToken();
    }

    const handleStorageChange = (event) => {
      if (event.key === "token") {
        verifyUserToken();
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  async function verifyUserToken() {
    const token = localStorage.getItem("token");
    if (!token) {
      setislogedin(false);
      setuserId(null);
      return;
    }

    try {
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/auth/verifyToken",
        {
          headers: { token },
        }
      );

      setislogedin(true);
      setuserId(data?.decoded?.id || null);
    } catch (error) {
      console.error("Token verification failed:", error);
      localStorage.removeItem("token");
      localStorage.removeItem("name");
      localStorage.removeItem("email");
      localStorage.removeItem("role");
      setislogedin(false);
      setuserId(null);
    }
  }

  return (
    <Authcontext.Provider value={{ islogedin, setislogedin, userId }}>
      {children}
    </Authcontext.Provider>
  );
}
