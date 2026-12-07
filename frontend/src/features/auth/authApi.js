import api from "../../lib/axios.js";

export const authApi = {
  login: async (payload) => {
    const response = await api.post("/auth/login", payload);
    return response.data.data;
  },
  register: async (payload) => {
    const response = await api.post("/auth/register", payload);
    return response.data.data;
  },
  me: async () => {
    const response = await api.get("/auth/me");
    return response.data.data;
  },
};
