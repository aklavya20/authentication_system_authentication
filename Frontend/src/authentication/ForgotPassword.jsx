import logo from "/logo.webp";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useContext, useEffect } from "react";
import { Authentication } from "../utils/Authentication";
import Loading from "../components/Loading";
import ThemeContext from "../utils/ThemeContext";
import Toast from "../components/Toast";
import { useState } from "react";
import { BsBrightnessLow } from "react-icons/bs";
import { MdOutlineBrightness3 } from "react-icons/md";

const VITE_API = import.meta.env.VITE_API;

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const { theme, setTheme } = useContext(ThemeContext);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastStatus, setToastStatus] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const url = `${VITE_API}/auth/forgot-password`;
      const res = await fetch(url, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        setToastMsg(error.msg || "An error occurred");
        setToastStatus(false);
        setShowToast(true);
        navigate("/forgot-password");
      } else {
        const success = await res.json();
        setToastMsg(success.msg || "Reset link is sent to your registerd mail");
        setToastStatus(true);
        setShowToast(true);
        navigate("/forgot-password");
      }
    } catch (error) {
      setToastMsg(`Network error. Please try again. ${error.message}`);
      setToastStatus(false);
      setShowToast(true);
    }
  };

  useEffect(() => {
    const verify = async () => {
      const verified = await Authentication();
      if (verified) {
        navigate("/home");
      } else {
        setLoading(false);
        navigate("/forgot-password");
      }
    };
    verify();
  }, [navigate]);

  if (loading) return <Loading />;

  return (
    <div
      className={`flex items-center justify-center min-h-screen ${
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

      <title>Forgot Password</title>

      <div
        className={`${
          theme ? "bg-zinc-800" : "bg-white"
        } p-8 rounded-xl shadow-2xl w-full max-w-sm animate-fade-in`}
      >
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Logo" className="w-20 h-auto" />
        </div>

        <h2
          className={`text-xl ${
            theme ? "text-white" : "text-zinc-900"
          } font-semibold mb-2 text-center`}
        >
          Forgot Password
        </h2>
        <p
          className={`text-sm ${
            theme ? "text-gray-400" : "text-zinc-900"
          } text-center mb-6`}
        >
          Enter your email to receive reset instructions.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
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
              placeholder="you@example.com"
              className={`w-full p-2 rounded-lg ${
                theme ? "bg-zinc-700 text-white" : "bg-gray-100 text-zinc-900"
              } focus:outline-none focus:ring-2 ${
                errors.email ? "ring-red-500" : "focus:ring-blue-500"
              }`}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Enter a valid email",
                },
              })}
            />
            {errors.email && (
              <p className="text-[#518dc9] text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#518dc9] hover:bg-blue-600 transition text-white p-2 rounded-lg font-medium"
          >
            {isSubmitting ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/" className="text-sm text-[#518dc9] hover:underline">
            Back to Login
          </Link>
        </div>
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

export default ForgotPassword;
