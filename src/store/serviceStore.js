import { create } from "zustand";
import serviceService from "../services/serviceService";

const initialMeta = {
  page: 1,
  limit: 10,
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
  list: [],
  activeServices: [],
  selectedService: null,

  meta: initialMeta,
  filters: initialFilters,
  sort: initialSort,
  pagination: initialPagination,

  isLoadingList: false,
  isLoadingActiveServices: false,
  isSubmitting: false,

  fetchServices: async () => {
    set({ isLoadingList: true });
    try {
      const { pagination, filters, sort } = get();

      const filterConditions = [];

      if (filters.search) {
        filterConditions.push({
          field: "name",
          op: "contains",
          value: filters.search,
        });
      }

      if (filters.status !== "all") {
        filterConditions.push({
          field: "status",
          op: "eq",
          value: filters.status,
        });
      }

      if (filters.visibility !== "all") {
        filterConditions.push({
          field: "visibility",
          op: "eq",
          value: filters.visibility,
        });
      }

      const payload = {
        page: pagination.page,
        limit: pagination.limit,
        sort: [{ field: sort.field, dir: sort.dir }],
        ...(filterConditions.length === 1 && { filter: filterConditions[0] }),
        ...(filterConditions.length > 1 && {
          filter: { and: filterConditions },
        }),
      };

      const res = await serviceService.getList(payload);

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

  fetchActiveServices: async (search = "") => {
    set({ isLoadingActiveServices: true });

    try {
      const res = await serviceService.getAllActiveService({
        search,
      });

      set({
        activeServices: res.data || [],
      });
    } catch (error) {
      console.error(error.message);
    } finally {
      set({ isLoadingActiveServices: false });
    }
  },

  fetchServiceById: async (id) => {
    try {
      const res = await serviceService.getById(id);
      set({ selectedService: res.data || null });
    } catch (error) {
      console.error(error.message);
    }
  },

  createService: async (payload) => {
    set({ isSubmitting: true });
    try {
      const res = await serviceService.createService(payload);
      await get().fetchServices();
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
        service._id === id ? res.data : service,
      );

      set({ list: updatedList });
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
      const { list, pagination } = get();

      const filteredList = list.filter((service) => service._id !== id);

      set({ list: filteredList });

      if (filteredList.length === 0 && pagination.page > 1) {
        get().setPagination({ page: pagination.page - 1 });
      }
    } catch (error) {
      throw error;
    }
  },

  setFilters: (partialFilters) => {
    const { filters } = get();

    set({
      filters: { ...filters, ...partialFilters },
      pagination: { ...get().pagination, page: 1 },
    });

    get().fetchServices();
  },

  setSort: (sort) => {
    set({
      sort,
      pagination: { ...get().pagination, page: 1 },
    });

    get().fetchServices();
  },

  setPagination: (partialPagination) => {
    set({
      pagination: { ...get().pagination, ...partialPagination },
    });

    get().fetchServices();
  },

  resetServiceState: () => {
    set({
      list: [],
      activeServices: [],
      selectedService: null,
      meta: initialMeta,
      filters: initialFilters,
      sort: initialSort,
      pagination: initialPagination,
      isLoadingList: false,
      isLoadingActiveServices: false,
      isSubmitting: false,
    });
  },
}));

export default useServiceStore;
