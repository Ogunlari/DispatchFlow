import api from "../../lib/axios.js";

export const riderApi = {
  myDeliveries: async () => {
    const response = await api.get("/riders/me");
    return response.data.data;
  },
  getDelivery: async (orderId) => {
    const response = await api.get(`/tracking/order/${orderId}`);
    return response.data.data;
  },
  updateStatus: async (orderId, status, note) => {
    const response = await api.post(`/tracking/${orderId}/events`, { status, note });
    return response.data.data;
  },
  shareLocation: async ({ latitude, longitude, accuracy }) => {
    const response = await api.post("/riders/me/location", { latitude, longitude, accuracy });
    return response.data.data;
  },
  stopSharingLocation: async () => {
    const response = await api.delete("/riders/me/location");
    return response.data.data;
  },
};
