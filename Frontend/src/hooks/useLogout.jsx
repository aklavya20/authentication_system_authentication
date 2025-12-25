import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const VITE_API = import.meta.env.VITE_API;

export default function useLogout(idleTime) {
  const navigate = useNavigate();
  const timeoutRef = useRef(null);

  const logout = async () => {
    try {
      await fetch(`${VITE_API}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      navigate("/");
    }
  };

  const resetTimer = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(logout, idleTime);
  };

  useEffect(() => {
    const events = ["mousemove", "keydown", "scroll", "click"];
    const handleActivity = () => resetTimer();

    events.forEach((event) => window.addEventListener(event, handleActivity));
    resetTimer();

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      events.forEach((event) => window.removeEventListener(event, handleActivity)
      );
    };
  }, []);
}
