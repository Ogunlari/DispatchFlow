import api from "../../lib/axios.js";

export const trackingApi = {
  track: async (reference) => {
    const response = await api.get(`/tracking/${encodeURIComponent(reference)}`);
    return response.data.data;
  },
  order: async (orderId) => {
    const response = await api.get(`/tracking/order/${orderId}`);
    return response.data.data;
  },
};
