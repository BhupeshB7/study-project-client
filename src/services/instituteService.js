import api from "../config/api";

export const instituteService = {
  getList: async () => {
    return api.get("/institute/list");
  },
};

export default instituteService;
