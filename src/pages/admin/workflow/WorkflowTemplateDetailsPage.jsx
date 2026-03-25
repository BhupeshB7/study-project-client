"use client";

import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import {
  ArrowLeft,
  Pencil,
  Trash2,
  CalendarDays,
  User,
  Loader2,
  GitBranch,
  Layers,
  ShieldCheck,
  ShieldOff,
  Mail,
  CheckCircle2,
  Circle,
  ArrowRight,
} from "lucide-react";
import { Button, Popconfirm } from "antd";
import useWorkflowTemplateStore from "../../../store/workflowTemplateStore";

const STEP_TYPE_LABELS = {
  approval: "Approval",
  document_upload: "Document Upload",
  review: "Review",
  notification: "Notification",
  auto_assign: "Auto Assign",
  payment: "Payment",
  queue_visit: "Queue Visit",
};

const STEP_TYPE_COLORS = {
  approval:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
  document_upload:
    "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  review:
    "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400",
  notification:
    "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  auto_assign:
    "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-400",
  payment: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400",
  queue_visit:
    "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400",
};

const DetailRow = ({ icon: Icon, label, children }) => (
  <div className="flex items-start gap-3 py-4 border-b border-gray-100 dark:border-zinc-800/60 last:border-0">
    <div className="p-1.5 bg-gray-100 dark:bg-zinc-800 rounded-lg mt-0.5">
      <Icon className="w-3.5 h-3.5 text-gray-500 dark:text-zinc-400" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs font-bold text-gray-400 dark:text-zinc-600 uppercase tracking-wider mb-1">
        {label}
      </p>
      <div className="text-sm text-gray-800 dark:text-zinc-200">{children}</div>
    </div>
  </div>
);

const WorkflowTemplateDetailsPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { selectedTemplate, isLoadingList, fetchTemplateById, deleteTemplate } =
    useWorkflowTemplateStore();

  useEffect(() => {
    fetchTemplateById(id);
  }, [id]);

  const handleDelete = async () => {
    try {
      await deleteTemplate(id);
      toast.success("Template deleted successfully");
      navigate("/admin/workflow-templates");
    } catch (error) {
      toast.error(error.message || "Failed to delete template");
    }
  };

  if (isLoadingList || !selectedTemplate) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
          <p className="text-sm text-gray-500 dark:text-zinc-500">
            Loading template...
          </p>
        </div>
      </div>
    );
  }

  const isActive = selectedTemplate.status === "active";
  const serviceName =
    typeof selectedTemplate.serviceId === "object"
      ? selectedTemplate.serviceId?.name
      : selectedTemplate.serviceId;

  const createdByName =
    typeof selectedTemplate.createdBy === "object"
      ? selectedTemplate.createdBy?.fullName
      : selectedTemplate.createdBy;

  const createdByEmail =
    typeof selectedTemplate.createdBy === "object"
      ? selectedTemplate.createdBy?.email
      : null;

  const steps = selectedTemplate.steps || [];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a] p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Back + Header */}
        <div>
          <button
            onClick={() => navigate("/admin/workflow-templates")}
            className="flex items-center gap-2 text-sm text-gray-500 dark:text-zinc-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors mb-4 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-300" />
            Back to Workflow Templates
          </button>

          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-zinc-100">
                {selectedTemplate.name}
              </h1>
              <p className="text-sm text-gray-500 dark:text-zinc-500 mt-1">
                Workflow template details
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                onClick={() => navigate(`/admin/workflow-templates/${id}/edit`)}
                icon={<Pencil className="w-4 h-4" />}
                className="flex items-center gap-2 rounded-xl h-9 px-4 border-blue-200 text-blue-600 dark:border-blue-800/50 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all"
              >
                Edit
              </Button>
              <Popconfirm
                title="Delete template"
                description={
                  <span className="text-xs text-gray-500">
                    This cannot be undone.
                  </span>
                }
                onConfirm={handleDelete}
                okText="Delete"
                cancelText="Cancel"
                okButtonProps={{ danger: true }}
              >
                <Button
                  danger
                  icon={<Trash2 className="w-4 h-4" />}
                  className="flex items-center gap-2 rounded-xl h-9 px-4 transition-all"
                >
                  Delete
                </Button>
              </Popconfirm>
            </div>
          </div>
        </div>

        {/* Details Card */}
        <div className="bg-white dark:bg-[#111111] rounded-2xl border border-gray-200/80 dark:border-zinc-800/80 shadow-sm overflow-hidden">
          <div className="h-1.5 bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-600" />
          <div className="p-6">
            {/* Status */}
            <DetailRow icon={isActive ? ShieldCheck : ShieldOff} label="Status">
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
            </DetailRow>

            {/* Service */}
            {serviceName && (
              <DetailRow icon={GitBranch} label="Service">
                <span className="font-medium text-gray-700 dark:text-zinc-300">
                  {serviceName}
                </span>
              </DetailRow>
            )}

            {/* Description */}
            {selectedTemplate.description && (
              <DetailRow icon={Layers} label="Description">
                <p className="text-gray-600 dark:text-zinc-400 leading-relaxed">
                  {selectedTemplate.description}
                </p>
              </DetailRow>
            )}

            {/* Created By */}
            {createdByName && (
              <DetailRow icon={User} label="Created By">
                <div className="space-y-1">
                  <p className="text-gray-700 dark:text-zinc-300 font-medium">
                    {createdByName}
                  </p>
                  {createdByEmail && (
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-zinc-600">
                      <Mail className="w-3 h-3" />
                      {createdByEmail}
                    </div>
                  )}
                </div>
              </DetailRow>
            )}

            {/* Created At */}
            <DetailRow icon={CalendarDays} label="Created At">
              <span className="text-gray-700 dark:text-zinc-300">
                {selectedTemplate.createdAt
                  ? new Date(selectedTemplate.createdAt).toLocaleDateString(
                      "en-IN",
                      { day: "numeric", month: "long", year: "numeric" },
                    )
                  : "—"}
              </span>
            </DetailRow>
          </div>
        </div>

        {/* Steps Card */}
        <div className="bg-white dark:bg-[#111111] rounded-2xl border border-gray-200/80 dark:border-zinc-800/80 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 dark:border-zinc-800/60 flex items-center gap-2">
            <Layers className="w-4 h-4 text-violet-500" />
            <h2 className="text-sm font-bold text-gray-700 dark:text-zinc-300">
              Workflow Steps
            </h2>
            <span className="ml-1 px-2 py-0.5 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 text-xs font-bold">
              {steps.length}
            </span>
          </div>

          <div className="p-6">
            {steps.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-gray-400 dark:text-zinc-600">
                  No steps defined for this template.
                </p>
              </div>
            ) : (
              <div className="space-y-0">
                {steps.map((step, index) => (
                  <div key={step._id || index} className="flex gap-4">
                    {/* Timeline */}
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-500/20 border-2 border-emerald-300 dark:border-emerald-700 flex items-center justify-center shrink-0 z-10">
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          {step.order || index + 1}
                        </span>
                      </div>
                      {index < steps.length - 1 && (
                        <div className="w-0.5 flex-1 bg-gray-200 dark:bg-zinc-800 my-1 min-h-[20px]" />
                      )}
                    </div>

                    {/* Step Content */}
                    <div
                      className={`flex-1 pb-5 ${index === steps.length - 1 ? "" : ""}`}
                    >
                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div>
                          <p className="font-semibold text-gray-800 dark:text-zinc-200 text-sm">
                            {step.name}
                          </p>
                          {step.assignToRole && (
                            <p className="text-xs text-gray-400 dark:text-zinc-600 mt-0.5">
                              Assigned to:{" "}
                              <span className="font-medium text-gray-600 dark:text-zinc-400 capitalize">
                                {step.assignToRole.toLowerCase()}
                              </span>
                            </p>
                          )}
                        </div>
                        {step.type && (
                          <span
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${STEP_TYPE_COLORS[step.type] || "bg-gray-100 text-gray-600 dark:bg-zinc-800 dark:text-zinc-400"}`}
                          >
                            {STEP_TYPE_LABELS[step.type] || step.type}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowTemplateDetailsPage;
