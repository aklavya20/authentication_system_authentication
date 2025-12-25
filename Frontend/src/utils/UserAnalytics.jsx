const VITE_API = import.meta.env.VITE_API;

const UserAnalytics = async (eventType, pageName, clickComponent) => {
  const url = `${VITE_API}/track/activity`;
  const eventTime = new Date().toISOString();
  const deviceInfo = `${navigator.platform}-${navigator.userAgent}`;
  const data = {
    eventType,
    eventTime,
    pageName,
    deviceInfo,
    clickComponent,
  };
  try {
    await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });
  } catch (err) {
    console.error("Error tracking user activity:", err);
  }
};

export default UserAnalytics;
