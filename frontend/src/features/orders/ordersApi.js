import api from "../../lib/axios.js";

export const ordersApi = {
  list: async (params = {}) => {
    const response = await api.get("/orders", { params });
    return response.data.data;
  },
  get: async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data.data;
  },
  create: async (payload) => {
    const response = await api.post("/orders", payload);
    return response.data.data;
  },
  update: async (id, payload) => {
    const response = await api.patch(`/orders/${id}`, payload);
    return response.data.data;
  },
  remove: async (id) => {
    const response = await api.delete(`/orders/${id}`);
    return response.data.data;
  },
};
