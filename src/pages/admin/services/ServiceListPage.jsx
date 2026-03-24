"use client";

import React, { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Plus,
  Search,
  LayoutGrid,
  SlidersHorizontal,
  ArrowUpDown,
  Trash2,
  Pencil,
  Eye,
  ShieldCheck,
  ShieldOff,
  Globe,
  Lock,
} from "lucide-react";
import { Button, Popconfirm, Select, Input } from "antd";
import useServiceStore from "../../../store/serviceStore";

const { Option } = Select;

const StatusBadge = ({ status }) => {
  const isActive = status === "active";
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
        isActive
          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400"
          : "bg-gray-100 text-gray-500 dark:bg-zinc-800 dark:text-zinc-500"
      }`}
    >
      {isActive ? (
        <ShieldCheck className="w-3 h-3" />
      ) : (
        <ShieldOff className="w-3 h-3" />
      )}
      {isActive ? "Active" : "Inactive"}
    </span>
  );
};

const VisibilityBadge = ({ visibility }) => {
  const isPublic = visibility === "public";
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
        isPublic
          ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
          : "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400"
      }`}
    >
      {isPublic ? <Globe className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
      {isPublic ? "Public" : "Private"}
    </span>
  );
};

const ServiceListPage = () => {
  const navigate = useNavigate();
  const {
    list,
    isLoadingList,
    filters,
    sort,
    pagination,
    fetchServices,
    deleteService,
    setFilters,
    setSort,
    setPagination,
  } = useServiceStore();

  useEffect(() => {
    fetchServices();
  }, []);

  const filteredAndSorted = useMemo(() => {
    let result = [...list];

    if (filters.search) {
      result = result.filter((s) =>
        s.name?.toLowerCase().includes(filters.search.toLowerCase()),
      );
    }
    if (filters.status !== "all") {
      result = result.filter((s) => s.status === filters.status);
    }
    if (filters.visibility !== "all") {
      result = result.filter((s) => s.visibility === filters.visibility);
    }

    result.sort((a, b) => {
      const { field, dir } = sort;
      let valA = a[field];
      let valB = b[field];
      if (field === "name") {
        valA = valA?.toLowerCase() ?? "";
        valB = valB?.toLowerCase() ?? "";
      } else {
        valA = new Date(valA);
        valB = new Date(valB);
      }
      if (valA < valB) return dir === "asc" ? -1 : 1;
      if (valA > valB) return dir === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [list, filters, sort]);

  const paginated = useMemo(() => {
    const start = (pagination.page - 1) * pagination.limit;
    return filteredAndSorted.slice(start, start + pagination.limit);
  }, [filteredAndSorted, pagination]);

  const totalPages = Math.ceil(filteredAndSorted.length / pagination.limit);

  const handleDelete = async (id) => {
    try {
      await deleteService(id);
      toast.success("Service deleted successfully");
    } catch (error) {
      toast.error(error.message || "Failed to delete service");
    }
  };

  const sortOptions = [
    { label: "Newest First", value: "createdAt__desc" },
    { label: "Oldest First", value: "createdAt__asc" },
    { label: "Name A-Z", value: "name__asc" },
    { label: "Name Z-A", value: "name__desc" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-500/20 rounded-lg">
                <LayoutGrid className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-zinc-100">
                Services
              </h1>
            </div>
            <p className="text-sm text-gray-500 dark:text-zinc-500 ml-11">
              Manage all academic services
            </p>
          </div>
          <Button
            type="primary"
            icon={<Plus className="w-4 h-4" />}
            onClick={() => navigate("/admin/services/new")}
            className="flex items-center gap-2 h-10 px-5 rounded-xl border-none shadow-md green-gradient-btn"
          >
            Create Service
          </Button>
        </div>

        <div className="bg-white dark:bg-[#111111] rounded-2xl border border-gray-200/80 dark:border-zinc-800/80 shadow-sm">
          <div className="p-4 border-b border-gray-100 dark:border-zinc-800/60 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-zinc-500" />
              <input
                type="text"
                placeholder="Search services..."
                value={filters.search}
                onChange={(e) => setFilters({ search: e.target.value })}
                className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 placeholder-gray-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              <Select
                value={filters.status}
                onChange={(val) => setFilters({ status: val })}
                className="w-36"
                size="middle"
                suffixIcon={
                  <SlidersHorizontal className="w-3.5 h-3.5 text-gray-400" />
                }
              >
                <Option value="all">All Status</Option>
                <Option value="active">Active</Option>
                <Option value="inactive">Inactive</Option>
              </Select>

              <Select
                value={filters.visibility}
                onChange={(val) => setFilters({ visibility: val })}
                className="w-36"
                size="middle"
                suffixIcon={<Globe className="w-3.5 h-3.5 text-gray-400" />}
              >
                <Option value="all">All Visibility</Option>
                <Option value="public">Public</Option>
                <Option value="private">Private</Option>
              </Select>

              <Select
                value={`${sort.field}__${sort.dir}`}
                onChange={(val) => {
                  const [field, dir] = val.split("__");
                  setSort({ field, dir });
                }}
                className="w-40"
                size="middle"
                suffixIcon={
                  <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
                }
              >
                {sortOptions.map((o) => (
                  <Option key={o.value} value={o.value}>
                    {o.label}
                  </Option>
                ))}
              </Select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-zinc-800/60">
                  {[
                    "Name",
                    "Description",
                    "Visibility",
                    "Status",
                    "Created At",
                    "Actions",
                  ].map((col) => (
                    <th
                      key={col}
                      className="text-left px-5 py-3.5 text-xs font-bold text-gray-400 dark:text-zinc-600 uppercase tracking-wider"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {isLoadingList ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr
                      key={i}
                      className="border-b border-gray-50 dark:border-zinc-900"
                    >
                      {Array.from({ length: 6 }).map((_, j) => (
                        <td key={j} className="px-5 py-4">
                          <div className="h-4 bg-gray-100 dark:bg-zinc-800 rounded animate-pulse w-full max-w-[120px]" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : paginated.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-16">
                      <div className="flex flex-col items-center gap-3">
                        <div className="p-4 bg-gray-100 dark:bg-zinc-800 rounded-full">
                          <LayoutGrid className="w-7 h-7 text-gray-400 dark:text-zinc-600" />
                        </div>
                        <p className="text-gray-500 dark:text-zinc-500 font-medium">
                          No services found
                        </p>
                        <p className="text-xs text-gray-400 dark:text-zinc-600">
                          Try adjusting your filters or create a new service
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginated.map((service) => (
                    <tr
                      key={service._id}
                      className="border-b border-gray-50 dark:border-zinc-900 hover:bg-emerald-50/40 dark:hover:bg-emerald-500/5 transition-colors duration-300 group"
                    >
                      <td className="px-5 py-4">
                        <span className="font-semibold text-gray-800 dark:text-zinc-200">
                          {service.name}
                        </span>
                      </td>
                      <td className="px-5 py-4 max-w-[220px]">
                        <span className="text-gray-500 dark:text-zinc-500 truncate block">
                          {service.description || "—"}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <VisibilityBadge visibility={service.visibility} />
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={service.status} />
                      </td>
                      <td className="px-5 py-4 text-gray-500 dark:text-zinc-500 text-xs">
                        {service.createdAt
                          ? new Date(service.createdAt).toLocaleDateString(
                              "en-IN",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              },
                            )
                          : "—"}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button
                            onClick={() =>
                              navigate(`/admin/services/${service._id}`)
                            }
                            className="p-1.5 rounded-lg text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-400 transition-all"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              navigate(`/admin/services/${service._id}/edit`)
                            }
                            className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10 dark:hover:text-blue-400 transition-all"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <Popconfirm
                            title="Delete service"
                            description={
                              <span className="text-xs text-gray-500">
                                Only inactive services can be deleted. This
                                cannot be undone.
                              </span>
                            }
                            onConfirm={() => handleDelete(service._id)}
                            okText="Delete"
                            cancelText="Cancel"
                            okButtonProps={{ danger: true }}
                          >
                            <button
                              className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 dark:hover:text-red-400 transition-all"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </Popconfirm>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="px-5 py-4 border-t border-gray-100 dark:border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-gray-400 dark:text-zinc-600">
                Showing{" "}
                <span className="font-semibold text-gray-600 dark:text-zinc-400">
                  {(pagination.page - 1) * pagination.limit + 1}–
                  {Math.min(
                    pagination.page * pagination.limit,
                    filteredAndSorted.length,
                  )}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-gray-600 dark:text-zinc-400">
                  {filteredAndSorted.length}
                </span>{" "}
                services
              </p>
              <div className="flex items-center gap-1">
                <button
                  disabled={pagination.page === 1}
                  onClick={() => setPagination({ page: pagination.page - 1 })}
                  className="px-3 py-1.5 text-xs rounded-lg border border-gray-200 dark:border-zinc-800 text-gray-500 dark:text-zinc-500 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-600 dark:hover:bg-emerald-500/10 dark:hover:border-emerald-800 dark:hover:text-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (p) => (
                    <button
                      key={p}
                      onClick={() => setPagination({ page: p })}
                      className={`w-8 h-8 text-xs rounded-lg font-medium transition-all ${
                        p === pagination.page
                          ? "bg-emerald-600 text-white dark:bg-emerald-500 shadow-sm"
                          : "border border-gray-200 dark:border-zinc-800 text-gray-500 dark:text-zinc-500 hover:bg-emerald-50 hover:text-emerald-600 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-400"
                      }`}
                    >
                      {p}
                    </button>
                  ),
                )}
                <button
                  disabled={pagination.page === totalPages}
                  onClick={() => setPagination({ page: pagination.page + 1 })}
                  className="px-3 py-1.5 text-xs rounded-lg border border-gray-200 dark:border-zinc-800 text-gray-500 dark:text-zinc-500 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-600 dark:hover:bg-emerald-500/10 dark:hover:border-emerald-800 dark:hover:text-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceListPage;
