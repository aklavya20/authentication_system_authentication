import logo from "/logo.webp";
import  ThemeContext  from "../utils/ThemeContext";
import { useContext } from "react";

const Loading = () => {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <div
      className={`h-screen w-screen ${
        theme ? "bg-zinc-900" : "bg-white"
      } flex items-center justify-center`}
      onDoubleClick={() => {
        setTheme(!theme);
      }}
    >
      <img src={logo} alt="Meril Logo" className="w-auto h-36 animate-pulse" />
    </div>
  );
};

export default Loading;
