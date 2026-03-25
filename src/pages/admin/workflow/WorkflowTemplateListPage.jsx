"use client";

import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Plus,
  GitBranch,
  Eye,
  Pencil,
  Trash2,
  ShieldCheck,
  ShieldOff,
  SlidersHorizontal,
  Layers,
} from "lucide-react";
import { Button, Popconfirm, Select } from "antd";
import useWorkflowTemplateStore from "../../../store/workflowTemplateStore";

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

const WorkflowTemplateListPage = () => {
  const navigate = useNavigate();
  const {
    list,
    isLoadingList,
    filters,
    pagination,
    meta,
    fetchTemplates,
    deleteTemplate,
    setFilters,
    setPagination,
  } = useWorkflowTemplateStore();

  useEffect(() => {
    fetchTemplates();
  }, []);

  const totalPages = meta.pages;

  const handleDelete = async (id) => {
    try {
      await deleteTemplate(id);
      toast.success("Template deleted successfully");
    } catch (error) {
      toast.error(error.message || "Failed to delete template");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-500/20 rounded-lg">
                <GitBranch className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-zinc-100">
                Workflow Templates
              </h1>
            </div>
            <p className="text-sm text-gray-500 dark:text-zinc-500 ml-11">
              Manage approval workflows for services
            </p>
          </div>
          <Button
            type="primary"
            icon={<Plus className="w-4 h-4" />}
            onClick={() => navigate("/admin/workflow-templates/new")}
            className="flex items-center gap-2 h-10 px-5 rounded-xl border-none shadow-md green-gradient-btn"
          >
            Create Template
          </Button>
        </div>

        {/* Table Card */}
        <div className="bg-white dark:bg-[#111111] rounded-2xl border border-gray-200/80 dark:border-zinc-800/80 shadow-sm">
          {/* Filters */}
          <div className="p-4 border-b border-gray-100 dark:border-zinc-800/60 flex gap-3">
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
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-zinc-800/60">
                  {[
                    "Template Name",
                    "Service",
                    "Steps",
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
                ) : list.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-16">
                      <div className="flex flex-col items-center gap-3">
                        <div className="p-4 bg-gray-100 dark:bg-zinc-800 rounded-full">
                          <GitBranch className="w-7 h-7 text-gray-400 dark:text-zinc-600" />
                        </div>
                        <p className="text-gray-500 dark:text-zinc-500 font-medium">
                          No workflow templates found
                        </p>
                        <p className="text-xs text-gray-400 dark:text-zinc-600">
                          Create a workflow template to get started
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  list.map((template) => (
                    <tr
                      key={template._id}
                      className="border-b border-gray-50 dark:border-zinc-900 hover:bg-emerald-50/40 dark:hover:bg-emerald-500/5 transition-colors duration-300 group"
                    >
                      <td className="px-5 py-4">
                        <span className="font-semibold text-gray-800 dark:text-zinc-200">
                          {template.name}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-gray-500 dark:text-zinc-400">
                        {typeof template.serviceId === "object"
                          ? template.serviceId?.name
                          : template.serviceId || "—"}
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold">
                          <Layers className="w-3 h-3" />
                          {template.steps?.length ?? 0} steps
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={template.status} />
                      </td>
                      <td className="px-5 py-4 text-gray-500 dark:text-zinc-500 text-xs">
                        {template.createdAt
                          ? new Date(template.createdAt).toLocaleDateString(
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
                              navigate(
                                `/admin/workflow-templates/${template._id}`,
                              )
                            }
                            className="p-1.5 rounded-lg text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-400 transition-all"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              navigate(
                                `/admin/workflow-templates/${template._id}/edit`,
                              )
                            }
                            className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10 dark:hover:text-blue-400 transition-all"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <Popconfirm
                            title="Delete template"
                            description={
                              <span className="text-xs text-gray-500">
                                This action cannot be undone.
                              </span>
                            }
                            onConfirm={() => handleDelete(template._id)}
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

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-5 py-4 border-t border-gray-100 dark:border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-gray-400 dark:text-zinc-600">
                Showing{" "}
                <span className="font-semibold text-gray-600 dark:text-zinc-400">
                  {(pagination.page - 1) * pagination.limit + 1}–
                  {Math.min(pagination.page * pagination.limit, meta.total)}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-gray-600 dark:text-zinc-400">
                  {meta.total}
                </span>{" "}
                templates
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

export default WorkflowTemplateListPage;
