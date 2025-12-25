import { useContext, useEffect, useState } from "react";
import logo from "/logo.webp";
import { Link, useNavigate } from "react-router-dom";
import { GiCancel } from "react-icons/gi";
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
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const VITE_API = import.meta.env.VITE_API;

const Signup = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [resResult, setResResult] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastStatus, setToastStatus] = useState(true);
  const { theme, setTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    const verify = async () => {
      const verified = await Authentication();
      if (verified) {
        navigate("/home");
      } else {
        setLoading(false);
        navigate("/signup");
      }
    };
    verify();
  }, []);

  useEffect(() => {
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [file]);

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("name", data.fullName);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("file", file);

    try {
      const url = `${VITE_API}/auth/signup`;
      const res = await fetch(url, {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const result = await res.json();
      setResResult(result);

      if (!res.ok) {
        setToastMsg("SignUp Failed. Please try again!");
        setToastStatus(false);
        setShowToast(true);
        return;
      }

      setToastMsg(`${result.data}`);
      setToastStatus(true);
      setShowToast(true);
      setTimeout(() => {
        navigate("/home");
      }, 3000);
    } catch (err) {
      setToastMsg(`Network error. Please try again. ${resResult}`);
      setToastStatus(false);
      setShowToast(true);
    }
  };

  if (loading) return <Loading />;

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 min-h-screen ${
        theme ? "bg-zinc-900 text-white" : "bg-white text-zinc-900"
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

      <title>Sign Up</title>

      <Slider />

      <div className="flex items-center justify-center px-6">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className={`w-full max-w-md ${
            theme ? "bg-zinc-800" : "bg-white"
          } rounded-xl p-8 shadow-xl space-y-5`}
        >
          <div className="flex justify-center mb-4">
            <img src={logo} alt="Logo" className="w-20 h-auto" />
          </div>

          <h2 className="text-2xl font-medium text-center">Create Account</h2>

          <div>
            <input
              {...register("fullName")}
              placeholder="Full Name"
              className={`w-full px-4 py-2 rounded-lg ${
                theme ? "bg-zinc-700 text-white" : "bg-gray-100 text-zinc-900"
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.fullName && (
              <p className="text-[#518dc9] text-sm mt-1">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <input
              {...register("email")}
              type="email"
              placeholder="Email"
              className={`w-full px-4 py-2 rounded-lg ${
                theme ? "bg-zinc-700 text-white" : "bg-gray-100 text-zinc-900"
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.email && (
              <p className="text-[#518dc9] text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <input
              {...register("password")}
              type="password"
              placeholder="Password"
              className={`w-full px-4 py-2 rounded-lg ${
                theme ? "bg-zinc-700 text-white" : "bg-gray-100 text-zinc-900"
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.password && (
              <p className="text-[#518dc9] text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
            className={`w-full px-4 py-2 rounded-lg ${
              theme ? "bg-zinc-700 text-white" : "bg-gray-100 text-zinc-900"
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
          />

          {preview && (
            <div className="flex flex-col items-center gap-2 mt-2">
              <img
                src={preview}
                alt="Preview"
                className="max-h-40 rounded-lg shadow-md"
              />
              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setPreview(null);
                }}
                className="flex items-center gap-1 text-[#518dc9] text-sm hover:underline"
              >
                <GiCancel size={18} />
                Cancel Upload
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-2 bg-[#518dc9] text-white font-semibold rounded-lg hover:bg-blue-400 transition"
          >
            Sign Up
          </button>

          <p className="text-center text-sm mt-2">
            Already have an account?{" "}
            <Link to="/" className="text-blue-400 hover:underline">
              Log in
            </Link>
          </p>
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

export default Signup;
