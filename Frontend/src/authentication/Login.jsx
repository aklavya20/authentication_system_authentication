import { useContext, useEffect, useState } from "react";
import logo from "/logo.webp";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Authentication } from "../utils/Authentication";
import Loading from "../components/Loading";
import Slider from "../components/Slider";
import ThemeContext from "../utils/ThemeContext";
import { BsBrightnessLow } from "react-icons/bs";
import { MdOutlineBrightness3 } from "react-icons/md";
import Toast from "../components/Toast";

const schema = z.object({
  email: z.string().trim().min(1, "Email is required").email("Invalid email"),
  password: z.string().trim().min(6, "Password must be at least 6 characters"),
});

const VITE_API = import.meta.env.VITE_API;

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastStatus, setToastStatus] = useState(true);
  const [resResult, setResResult] = useState("");
  const { theme, setTheme } = useContext(ThemeContext);

  useEffect(() => {
    const verify = async () => {
      const verified = await Authentication();
      if (verified) {
        navigate("/home");
      } else {
        setLoading(false);
        navigate("/");
      }
    };

    verify();
  }, [navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const url = `${VITE_API}/auth/login`;
      const res = await fetch(url, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      setResResult(result);

      if (!res.ok) {
        setToastMsg(`${result.msg}`);
        setToastStatus(false);
        setShowToast(true);
        return;
      }

      setToastMsg("Login Successful");
      setToastStatus(true);
      setShowToast(true);
      setTimeout(() => {
        navigate("/home");
      }, 3000);
    } catch (err) {
      setToastMsg(`Network error. Please try again. ${resResult.msg}`);
      setToastStatus(false);
      setShowToast(true);
    }
  };

  if (loading) return <Loading />;

  return (
    <div
      className={`grid grid-cols-2 h-screen ${
        theme ? "bg-zinc-900" : "bg-white"
      }`}
      onDoubleClick={() => {
        setTheme(!theme);
      }}
    >
      <div className="absolute top-4 right-4 text-2xl cursor-pointer z-50">
        {theme ? (
          <MdOutlineBrightness3
            className="text-white rotate-[41deg]"
            onClick={() => setTheme(!theme)}
          />
        ) : (
          <BsBrightnessLow
            className="text-amber-400"
            onClick={() => setTheme(!theme)}
          />
        )}
      </div>
      <title>Login</title>
      <Slider />
      <div
        className={`flex items-center justify-center h-screen ${
          theme ? "bg-zinc-900" : "bg-white"
        }`}
      >
        <form
          className={`${
            theme ? "bg-zinc-800" : "bg-white"
          }  p-8 rounded-xl shadow-2xl w-full max-w-sm animate-fade-in`}
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex justify-center mb-6">
            <img src={logo} alt="Logo" className="w-20 h-auto" />
          </div>

          <div className="mb-4">
            <label
              className={`block ${
                theme ? "text-gray-300" : "text-zinc-900"
              } mb-1`}
            >
              Email
            </label>
            <input
              type="email"
              className={`w-full p-2 rounded-lg ${
                theme ? "bg-zinc-700 text-white" : "bg-gray-100 text-zinc-900"
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-[#518dc9] text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="mb-6">
            <label
              className={`block ${
                theme ? "text-gray-300" : "text-zinc-900"
              } mb-1`}
            >
              Password
            </label>
            <input
              type="password"
              className={`w-full p-2 rounded-lg ${
                theme ? "bg-zinc-700 text-white" : "bg-gray-100 text-zinc-900"
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="••••••••"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-[#518dc9] text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-[#518dc9] hover:bg-blue-600 transition text-white p-2 rounded-lg font-medium"
          >
            Login
          </button>

          <div className="mt-4 text-center">
            <Link
              to="/forgot-password"
              className="text-sm text-[#518dc9] hover:underline"
            >
              Forgot your password?
            </Link>
          </div>

          <div className="my-4 flex items-center">
            <hr
              className={`flex-grow ${
                theme ? "border-zinc-600" : "border-zinc-900"
              }`}
            />
            <span
              className={`mx-3 ${
                theme ? "text-zinc-400" : "text-zinc-900"
              } text-sm`}
            >
              or
            </span>
            <hr
              className={`flex-grow ${
                theme ? "border-zinc-600" : "border-zinc-900"
              }`}
            />
          </div>

          <div className="text-center">
            <Link
              to="/signup"
              className={`inline-block w-full ${
                theme
                  ? "bg-zinc-700 hover:bg-zinc-600 text-white"
                  : "bg-gray-100/60 hover:bg-gray-50 text-zinc-800"
              } p-2 rounded-lg text-sm font-medium transition`}
            >
              Create an Account
            </Link>
          </div>
        </form>
      </div>
      <Toast
        msg={toastMsg}
        status={toastStatus}
        ShowToast={showToast}
        SetShowToast={setShowToast}
      />
    </div>
  );
};

export default Login;
