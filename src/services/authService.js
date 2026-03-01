import api from "../config/api";

export const authService = {
  register: async (data) => {
    return api.post("/user/register", data);
  },

  verifyOtp: async (data) => {
    return api.post("/user/verify-otp", data);
  },

  login: async (data) => {
    return api.post("/user/login", data);
  },

  logout: async () => {
    return api.post("/user/logout");
  },

  logoutAll: async () => {
    return api.post("/user/logout-all");
  },

  getProfile: async () => {
    return api.get("/user/profile");
  },

  getSessions: async () => {
    return api.get("/user/sessions");
  },

  forgotPassword: async (data) => {
    return api.post("/user/forgot-password", data);
  },

  resetPassword: async (data) => {
    return api.post("/user/reset-password", data);
  },
};

export default authService;
