import api from "../../lib/axios.js";

export const settingsApi = {
  updateProfile: async (id, payload) => {
    const response = await api.patch(`/users/${id}`, payload);
    return response.data.data;
  },
};
