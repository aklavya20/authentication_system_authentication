import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaGithub,
  FaYoutube,
} from "react-icons/fa6";
import useClickTracking from "../hooks/useClickTracking"; // adjust path
import { useContext } from "react";
import ThemeContext from "../utils/ThemeContext";

export default function Footer() {
  const trackClick = useClickTracking();
  const { theme } = useContext(ThemeContext);

  return (
    <footer
      className={`${
        theme ? "bg-zinc-900 border-t" : "bg-white border-t"
      } shadow-sm z-0`}
    >
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div>
            <h3
              className={`text-sm font-semibold mb-4 ${
                theme ? "text-white" : "text-black"
              }`}
            >
              Solutions
            </h3>
            <ul className="space-y-2">
              {[
                "Vascular Intervention",
                "Cardiac Surgery",
                "Orthopaedics",
                "Endo Surgery",
                "Surgical Robots",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    onClick={() => trackClick(`Footer: ${item}`)}
                    className={`text-sm ${
                      theme
                        ? "text-gray-400 hover:text-white"
                        : "text-gray-600 hover:text-black"
                    }`}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className={`text-sm font-semibold mb-4 ${
                theme ? "text-white" : "text-black"
              }`}
            >
              Support
            </h3>
            <ul className="space-y-2">
              {["Submit ticket", "Documentation", "Guides"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    onClick={() => trackClick(`Footer: ${item}`)}
                    className={`text-sm ${
                      theme
                        ? "text-gray-400 hover:text-white"
                        : "text-gray-600 hover:text-black"
                    }`}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className={`text-sm font-semibold mb-4 ${
                theme ? "text-white" : "text-black"
              }`}
            >
              Company
            </h3>
            <ul className="space-y-2">
              {["About", "Blog", "Jobs", "Press"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    onClick={() => trackClick(`Footer: ${item}`)}
                    className={`text-sm ${
                      theme
                        ? "text-gray-400 hover:text-white"
                        : "text-gray-600 hover:text-black"
                    }`}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className={`text-sm font-semibold mb-4 ${
                theme ? "text-white" : "text-black"
              }`}
            >
              Legal
            </h3>
            <ul className="space-y-2">
              {["Terms of Service", "Privacy Policy", "License"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    onClick={() => trackClick(`Footer: ${item}`)}
                    className={`text-sm ${
                      theme
                        ? "text-gray-400 hover:text-white"
                        : "text-gray-600 hover:text-black"
                    }`}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="max-w-md">
            <h3
              className={`text-base font-semibold mb-2 ${
                theme ? "text-white" : "text-black"
              }`}
            >
              Subscribe to our newsletter
            </h3>
            <p
              className={`text-sm mb-4 ${
                theme ? "text-gray-400" : "text-gray-600"
              }`}
            >
              The latest news, articles, and resources, sent to your inbox
              weekly.
            </p>
            <form
              className="flex w-full"
              onSubmit={(e) => {
                e.preventDefault();
                trackClick("Footer: Newsletter Subscribe");
              }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className={`flex-1 px-4 py-1 text-base border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                  theme
                    ? "bg-zinc-800 text-white border-gray-600"
                    : "bg-white text-black border-gray-300"
                }`}
              />
              <button
                type="submit"
                className="bg-[#518dc9] text-white px-6 py-1 text-base font-medium rounded-r-lg hover:bg-blue-600 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className={`text-sm text-center md:text-left ${
              theme ? "text-gray-400" : "text-gray-600"
            }`}
          >
            © 2024 Your Company, Inc. All rights reserved.
          </p>
          <div
            className={`flex space-x-4 text-xl ${
              theme ? "text-gray-400" : "text-gray-600"
            }`}
          >
            <a href="#" onClick={() => trackClick("Footer: Facebook")}>
              <FaFacebookF
                className={`${theme ? "hover:text-white" : "hover:text-black"}`}
              />
            </a>
            <a href="#" onClick={() => trackClick("Footer: Instagram")}>
              <FaInstagram
                className={`${theme ? "hover:text-white" : "hover:text-black"}`}
              />
            </a>
            <a href="#" onClick={() => trackClick("Footer: Twitter")}>
              <FaXTwitter
                className={`${theme ? "hover:text-white" : "hover:text-black"}`}
              />
            </a>
            <a href="#" onClick={() => trackClick("Footer: GitHub")}>
              <FaGithub
                className={`${theme ? "hover:text-white" : "hover:text-black"}`}
              />
            </a>
            <a href="#" onClick={() => trackClick("Footer: YouTube")}>
              <FaYoutube
                className={`${theme ? "hover:text-white" : "hover:text-black"}`}
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
