import api from "../../lib/axios.js";

export const reconciliationApi = {
  list: async () => {
    const response = await api.get("/reconciliation");
    return response.data.data;
  },
  summary: async () => {
    const response = await api.get("/reconciliation/summary");
    return response.data.data;
  },
  save: async (payload) => {
    const response = await api.post("/reconciliation", payload);
    return response.data.data;
  },
};
