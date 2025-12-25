import { useContext, useEffect, useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Loading from "../components/Loading";
import BgVideo from "../components/BgVideo";
import { useNavigate } from "react-router-dom";
import { Authentication } from "../utils/Authentication";
import usePageTracking from "../hooks/usePageTracking";
import useLogout from "../hooks/useLogout";
import ThemeContext from "../utils/ThemeContext";

const Home = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const verify = async () => {
      const verified = await Authentication();
      if (verified) {
        setLoading(false);
        navigate("/home");
      } else {
        navigate("/");
      }
    };
    verify();
  }, [navigate]);
  const { theme, setTheme } = useContext(ThemeContext);

  usePageTracking();
  useLogout(10 * 60 * 1000);

  if (loading) return <Loading />;

  return (
    <div
      className={`${
        theme ? "bg-zinc-900" : "bg-white"
      } h-screen flex flex-col justify-evenly`}
      onDoubleClick={() => setTheme(!theme)}
    >
      <title>Home</title>
      <Header />
      <div className={`h-[700px] ${theme ? "bg-zinc-900" : "bg-white"}`}>
        <BgVideo />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
