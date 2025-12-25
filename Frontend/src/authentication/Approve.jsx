import { useContext } from "react";
import ThemeContext from "../utils/ThemeContext";
import logo from "/logo.webp";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Authentication } from "../utils/Authentication";
const VITE_API = import.meta.env.VITE_API;
const Approve = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const body = {
    email: searchParams.get("email"),
    approveToken: searchParams.get("approveToken"),
  };
  const { theme, setTheme } = useContext(ThemeContext);

  const verify = async () => {
    const verified = await Authentication();
    if (verified) {
      setLoading(false);
      navigate("/home");
    } else {
      navigate("/");
    }
    const url = `${VITE_API}/auth/approve-login`;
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
      console.error("Failed to Approve:", result);
      navigate("/");
    } else {
      navigate("/home");
    }
  };

  return (
    <div
      className={`h-screen w-screen ${
        theme ? "bg-zinc-900" : "bg-white"
      } flex items-center justify-center`}
      onDoubleClick={() => {
        setTheme(!theme);
      }}
    >
      <title>Approve Login</title>
      <img src={logo} alt="Meril Logo" className="w-auto h-36 animate-pulse" />
      <div className="text-center ml-4">
        <h1
          className={`text-2xl font-light ${
            theme ? "text-white" : "text-zinc-900"
          }`}
        >
          Please Click th button below to Approve Login Request.
        </h1>
        <div className="flex flex-row justify-center mt-4 gap-4">
          <button
            className="border rounded-2xl px-1 py-2 text-white bg-[#518dc9]"
            onClick={verify}
          >
            Approve Login
          </button>
          <button
            className="border rounded-2xl px-1 py-2 text-white bg-[#518dc9]"
            onClick={navigate("/")}
          >
            Deny Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Approve;
