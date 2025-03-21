import API from "../services/api";

const LogoutButton = () => {
  const handleLogout = async () => {
    try {
      await API.post("/auth/logout");
      localStorage.removeItem("authToken");
      window.location.href = "/";
    } catch (err) {
      console.error("❌ Logout Failed:", err);
    }
  };

  return <button onClick={handleLogout}>Logout</button>;
};
export default LogoutButton;
