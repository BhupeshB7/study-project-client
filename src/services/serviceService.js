import api from "../config/api";

export const serviceService = {
  health: async () => {
    return api.get("/service/health");
  },

  getList: async (payload) => {
    return api.post("/service", payload);
  },

  getById: async (id) => {
    return api.get(`/service/${id}`);
  },

  createService: async (payload) => {
    return api.post("/service/create", payload);
  },

  updateService: async (id, payload) => {
    return api.patch(`/service/${id}`, payload);
  },

  removeService: async (id) => {
    return api.delete(`/service/${id}`);
  },

  getAllActiveService: async () => {
    return api.post("/service/active");
  },
};

export default serviceService;
