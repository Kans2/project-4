import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:8080" });

// 🔹 Attach the access token to every request
API.interceptors.request.use((config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// 🔹 Automatically refresh token when expired
API.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response?.status === 401) {
            try {
                // Request new access token using refresh token
                const refreshToken = localStorage.getItem("refreshToken");
                const res = await axios.post(`/auth/refresh-token`, { refreshToken });

                localStorage.setItem("accessToken", res.data.accessToken);
                error.config.headers.Authorization = `Bearer ${res.data.accessToken}`;

                // Retry the failed request with the new token
                return axios(error.config);
            } catch (err) {
                console.error("❌ Session expired, please log in again.");
                localStorage.clear(); // Clear stored tokens
                window.location.reload();
            }
        }
        return Promise.reject(error);
    }
);

export default API;
