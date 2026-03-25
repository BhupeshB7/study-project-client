import api from "../config/api";

export const workflowTemplateService = {
  health: async () => {
    return api.get("/workflow/health");
  },

  createTemplate: async (payload) => {
    return api.post("/workflow/templates", payload);
  },

  getTemplates: async (query = {}) => {
    return api.get("/workflow/templates", { params: query });
  },

  getTemplateById: async (id) => {
    return api.get(`/workflow/templates/${id}`);
  },

  updateTemplate: async (id, payload) => {
    return api.patch(`/workflow/templates/${id}`, payload);
  },

  deleteTemplate: async (id) => {
    return api.delete(`/workflow/templates/${id}`);
  },

  getInstance: async (id) => {
    return api.get(`/workflow/instances/${id}`);
  },

  advanceStep: async (id, payload) => {
    return api.patch(`/workflow/instances/${id}/advance`, payload);
  },

  rejectStep: async (id, payload) => {
    return api.patch(`/workflow/instances/${id}/reject`, payload);
  },
};

export default workflowTemplateService;
