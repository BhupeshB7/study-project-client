import { create } from "zustand";
import { workflowTemplateService } from "../services/worflowTemplateService";

const initialMeta = { page: 1, limit: 10, total: 0, pages: 1 };
const initialFilters = { status: "all", serviceId: "" };
const initialPagination = { page: 1, limit: 10 };

const useWorkflowTemplateStore = create((set, get) => ({
  list: [],
  selectedTemplate: null,
  meta: initialMeta,
  filters: initialFilters,
  pagination: initialPagination,
  isLoadingList: false,
  isSubmitting: false,

  fetchTemplates: async () => {
    set({ isLoadingList: true });
    try {
      const { pagination, filters } = get();
      const params = { page: pagination.page, limit: pagination.limit };
      if (filters.status !== "all") params.status = filters.status;
      if (filters.serviceId) params.serviceId = filters.serviceId;
      const res = await workflowTemplateService.getTemplates(params);
      set({ list: res.data || [], meta: res.meta || initialMeta });
    } catch (err) {
      console.error(err.message);
    } finally {
      set({ isLoadingList: false });
    }
  },

  fetchTemplateById: async (id) => {
    set({ isLoadingList: true });
    try {
      const res = await workflowTemplateService.getTemplateById(id);
      set({ selectedTemplate: res.data || null });
    } catch (err) {
      console.error(err.message);
    } finally {
      set({ isLoadingList: false });
    }
  },

  createTemplate: async (payload) => {
    set({ isSubmitting: true });
    try {
      const res = await workflowTemplateService.createTemplate(payload);
      await get().fetchTemplates();
      return res;
    } catch (err) {
      throw err;
    } finally {
      set({ isSubmitting: false });
    }
  },

  updateTemplate: async (id, payload) => {
    set({ isSubmitting: true });
    try {
      const res = await workflowTemplateService.updateTemplate(id, payload);
      const updatedList = get().list.map((t) => (t._id === id ? res.data : t));
      set({ list: updatedList });
      return res;
    } catch (err) {
      throw err;
    } finally {
      set({ isSubmitting: false });
    }
  },

  deleteTemplate: async (id) => {
    try {
      await workflowTemplateService.deleteTemplate(id);
      const { list, pagination } = get();
      const filtered = list.filter((t) => t._id !== id);
      set({ list: filtered });
      if (filtered.length === 0 && pagination.page > 1) {
        get().setPagination({ page: pagination.page - 1 });
      }
    } catch (err) {
      throw err;
    }
  },

  setFilters: (partial) => {
    set({
      filters: { ...get().filters, ...partial },
      pagination: { ...get().pagination, page: 1 },
    });
    get().fetchTemplates();
  },

  setPagination: (partial) => {
    set({ pagination: { ...get().pagination, ...partial } });
    get().fetchTemplates();
  },

  resetState: () =>
    set({
      list: [],
      selectedTemplate: null,
      meta: initialMeta,
      filters: initialFilters,
      pagination: initialPagination,
    }),
}));

export default useWorkflowTemplateStore;
