import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import UserAnalytics from "../utils/UserAnalytics";

const usePageTracking = () => {
  const location = useLocation();
  useEffect(() => {
    const pageName = location.pathname;
    const eventType = "Page View";
    UserAnalytics(eventType, pageName, null);
  }, [location]);
};

export default usePageTracking;
