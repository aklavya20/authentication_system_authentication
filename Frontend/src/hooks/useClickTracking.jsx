import { useRef } from "react";
import { useLocation } from "react-router-dom";
import UserAnalytics from "../utils/UserAnalytics";
const useClickTracking = () => {
  const clickCounts = useRef({});
  const location = useLocation();
  const trackClick = (componentName) => {
    if (!clickCounts.current[componentName]) {
      clickCounts.current[componentName] = 0;
    }
    clickCounts.current[componentName] += 1;
    const pageName = location.pathname;

    UserAnalytics("CLICK", pageName, {
      [componentName]: clickCounts.current[componentName],
    });
  };

  return trackClick;
};

export default useClickTracking;
