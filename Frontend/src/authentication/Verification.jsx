import { useContext, useEffect } from "react";
import ThemeContext from "../utils/ThemeContext";
import logo from "/logo.webp";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Authentication } from "../utils/Authentication";
const VITE_API = import.meta.env.VITE_API;
const Verification = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const body = {
    email: searchParams.get("email"),
    token: searchParams.get("token"),
  };
  const { theme, setTheme } = useContext(ThemeContext);
  useEffect(() => {
    const verify = async () => {
      const verified = await Authentication();
      if (verified) {
        setLoading(false);
        navigate("/home");
      } else {
        navigate("/signup");
      }
      const url = `${VITE_API}/auth/send-verification`;
      const res = await fetch(url, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
      const result = await res.json();
      if (!res.ok) {
        console.error("Verification failed:", result);
        navigate("/signup");
      } else {
        navigate("/home");
      }
    };
    verify();
  }, []);
  return (
    <div
      className={`h-screen w-screen ${
        theme ? "bg-zinc-900" : "bg-white"
      } flex items-center justify-center`}
      onDoubleClick={() => {
        setTheme(!theme);
      }}
    >
      <title>Verification</title>
      <img src={logo} alt="Meril Logo" className="w-auto h-36 animate-pulse" />
      <div className="text-center ml-4">
        <h1
          className={`text-2xl font-light ${
            theme ? "text-white" : "text-zinc-900"
          }`}
        >
          Verification in Progress
        </h1>
        <p
          className={`text-xl font-light ${
            theme ? "text-white" : "text-zinc-900"
          }`}
        >
          Please wait while we verify your account.
        </p>
      </div>
    </div>
  );
};

export default Verification;
