import api from "../../lib/axios.js";

export const dispatchApi = {
  list: async (params = {}) => {
    const response = await api.get("/dispatch", { params });
    return response.data.data;
  },
  assign: async (payload) => {
    const response = await api.post("/dispatch/assign", payload);
    return response.data.data;
  },
  unassign: async (id) => {
    const response = await api.post(`/dispatch/${id}/unassign`);
    return response.data.data;
  },
  complete: async (id) => {
    const response = await api.post(`/dispatch/${id}/complete`);
    return response.data.data;
  },
};
