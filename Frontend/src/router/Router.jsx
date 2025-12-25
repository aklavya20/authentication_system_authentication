import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "../authentication/Signup";
import Login from "../authentication/Login";
import ForgotPassword from "../authentication/ForgotPassword";
import ResetPassword from "../authentication/ResetPassword";
import Home from "../pages/home";
import ThemeContext from "../utils/ThemeContext";
import { useState } from "react";
import Verification from "../authentication/Verification";
import Approve from "../authentication/Approve";

const Router = () => {
  const [theme, setTheme] = useState(false);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verification" element={<Verification />} />
          <Route path="/approve-login" element={<Approve />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </ThemeContext.Provider>
  );
};

export default Router;
