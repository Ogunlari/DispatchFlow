import api from "../../lib/axios.js";

export const dashboardApi = {
  getStats: async (params = {}) => {
    const response = await api.get("/dashboard", { params });
    return response.data.data;
  },
};
