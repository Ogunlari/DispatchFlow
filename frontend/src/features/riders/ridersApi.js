import api from "../../lib/axios.js";

export const ridersApi = {
  list: async (params = {}) => {
    const response = await api.get("/riders", { params });
    return response.data.data;
  },
  get: async (id) => {
    const response = await api.get(`/riders/${id}`);
    return response.data.data;
  },
  me: async () => {
    const response = await api.get("/riders/me");
    return response.data.data;
  },
  create: async (payload) => {
    const response = await api.post("/riders", payload);
    return response.data.data;
  },
  update: async (id, payload) => {
    const response = await api.patch(`/riders/${id}`, payload);
    return response.data.data;
  },
  setAvailability: async (id, isAvailable) => {
    const response = await api.patch(`/riders/${id}/availability`, { isAvailable });
    return response.data.data;
  },
  remove: async (id) => {
    const response = await api.delete(`/riders/${id}`);
    return response.data.data;
  },
};
