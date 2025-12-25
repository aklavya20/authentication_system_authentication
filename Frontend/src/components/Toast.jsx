import React, { useEffect } from "react";
import { FiCheckCircle, FiXCircle } from "react-icons/fi";

const Toast = ({ msg, status = true, ShowToast, SetShowToast }) => {
  useEffect(() => {
    if (ShowToast) {
      const timer = setTimeout(() => {
        SetShowToast(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [ShowToast, SetShowToast]);

  if (!ShowToast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-md border transition-all duration-300
        ${
          status
            ? "bg-green-100 border-green-400 text-green-800"
            : "bg-red-100 border-red-400 text-red-800"
        }`}
      >
        {status ? (
          <FiCheckCircle className="text-green-600 text-xl" />
        ) : (
          <FiXCircle className="text-red-600 text-xl" />
        )}
        <span className="text-sm font-medium">{msg}</span>
      </div>
    </div>
  );
};

export default Toast;
