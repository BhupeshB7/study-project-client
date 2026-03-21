import api from "../config/api";

export const serviceService = {
  health: async () => {
    return api.get("/service/health");
  },

  getList: async () => {
    return api.get("/service");
  },

  getById: async (id) => {
    return api.get(`/service/${id}`);
  },

  createService: async (payload) => {
    return api.post("/service", payload);
  },

  updateService: async (id, payload) => {
    return api.patch(`/service/${id}`, payload);
  },

  removeService: async (id) => {
    return api.delete(`/service/${id}`);
  },
};

export default serviceService;
