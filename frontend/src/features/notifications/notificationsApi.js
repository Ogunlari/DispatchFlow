import api from "../../lib/axios.js";

export const notificationsApi = {
  list: async () => {
    const response = await api.get("/notifications");
    return response.data.data;
  },
  markRead: async (id) => {
    const response = await api.patch(`/notifications/${id}/read`);
    return response.data.data;
  },
  markAllRead: async () => {
    const response = await api.patch("/notifications/read-all");
    return response.data.data;
  },
};
