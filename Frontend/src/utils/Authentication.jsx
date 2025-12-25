const VITE_API = import.meta.env.VITE_API;

export const Authentication = async () => {
  try {
    const url = `${VITE_API}/auth/verification`;
    const res = await fetch(url, {
      method: "POST",
      credentials: "include",
    });
    if (!res.ok) return false;
    const data = await res.json();
    console.log(data);
    return data;
  } catch (err) {
    console.error("Verification Failed:", err);
    return false;
  }
};
