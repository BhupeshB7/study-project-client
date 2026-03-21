import { create } from "zustand";
import serviceService from "../services/serviceService";

const initialMeta = {
  page: 1,
  limit: 24,
  total: 0,
  pages: 1,
};

const initialFilters = {
  search: "",
  status: "all",
  visibility: "all",
};

const initialSort = {
  field: "createdAt",
  dir: "desc",
};

const initialPagination = {
  page: 1,
  limit: 10,
};

const useServiceStore = create((set, get) => ({
  // ================= STATE =================

  list: [],
  selectedService: null,

  meta: initialMeta,

  filters: initialFilters,

  sort: initialSort,

  pagination: initialPagination,

  isLoadingList: false,
  isSubmitting: false,

  // ================= ACTIONS =================

  fetchServices: async () => {
    set({ isLoadingList: true });

    try {
      const res = await serviceService.getList();

      set({
        list: res.data || [],
        meta: res.meta || initialMeta,
      });
    } catch (error) {
      console.error(error.message);
    } finally {
      set({ isLoadingList: false });
    }
  },

  fetchServiceById: async (id) => {
    try {
      const res = await serviceService.getById(id);

      set({
        selectedService: res.data || null,
      });
    } catch (error) {
      console.error(error.message);
    }
  },

  createService: async (payload) => {
    set({ isSubmitting: true });

    try {
      const res = await serviceService.createService(payload);

      const { list } = get();

      set({
        list: [...list, res.data],
      });

      return res;
    } catch (error) {
      throw error;
    } finally {
      set({ isSubmitting: false });
    }
  },

  updateService: async (id, payload) => {
    set({ isSubmitting: true });

    try {
      const res = await serviceService.updateService(id, payload);

      const { list } = get();

      const updatedList = list.map((service) =>
        service.id === id ? res.data : service
      );

      set({
        list: updatedList,
      });

      return res;
    } catch (error) {
      throw error;
    } finally {
      set({ isSubmitting: false });
    }
  },

  deleteService: async (id) => {
    try {
      await serviceService.removeService(id);

      const { list } = get();

      const filteredList = list.filter((service) => service.id !== id);

      set({
        list: filteredList,
      });
    } catch (error) {
      throw error;
    }
  },

  setFilters: (partialFilters) => {
    const { filters } = get();

    set({
      filters: {
        ...filters,
        ...partialFilters,
      },
      pagination: {
        ...get().pagination,
        page: 1,
      },
    });
  },

  setSort: (sort) => {
    set({
      sort,
      pagination: {
        ...get().pagination,
        page: 1,
      },
    });
  },

  setPagination: (partialPagination) => {
    set({
      pagination: {
        ...get().pagination,
        ...partialPagination,
      },
    });
  },

  resetServiceState: () => {
    set({
      list: [],
      selectedService: null,
      meta: initialMeta,
      filters: initialFilters,
      sort: initialSort,
      pagination: initialPagination,
      isLoadingList: false,
      isSubmitting: false,
    });
  },
}));

export default useServiceStore;
