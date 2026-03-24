"use client";

import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Globe,
  Lock,
  ShieldCheck,
  ShieldOff,
  CalendarDays,
  User,
  Building2,
  Mail,
  Loader2,
  FileText,
} from "lucide-react";
import { Button, Popconfirm } from "antd";
import useServiceStore from "../../../store/serviceStore";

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

const ServiceDetailsPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { selectedService, isLoadingList, fetchServiceById, deleteService } =
    useServiceStore();

  useEffect(() => {
    fetchServiceById(id);
  }, [id]);

  const handleDelete = async () => {
    try {
      await deleteService(id);
      toast.success("Service deleted successfully");
      navigate("/admin/services");
    } catch (error) {
      toast.error(error.message || "Failed to delete service");
    }
  };

  if (isLoadingList || !selectedService) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
          <p className="text-sm text-gray-500 dark:text-zinc-500">
            Loading service...
          </p>
        </div>
      </div>
    );
  }

  const isActive = selectedService.status === "active";
  const isPublic = selectedService.visibility === "public";

  const createdByName =
    typeof selectedService.createdBy === "object" &&
    selectedService.createdBy !== null
      ? selectedService.createdBy.fullName
      : selectedService.createdBy;

  const createdByEmail =
    typeof selectedService.createdBy === "object" &&
    selectedService.createdBy !== null
      ? selectedService.createdBy.email
      : null;

  const createdByRole =
    typeof selectedService.createdBy === "object" &&
    selectedService.createdBy !== null
      ? selectedService.createdBy.role
      : null;

  const instituteName =
    typeof selectedService.instituteId === "object" &&
    selectedService.instituteId !== null
      ? selectedService.instituteId.name
      : selectedService.instituteId;

  const instituteCode =
    typeof selectedService.instituteId === "object" &&
    selectedService.instituteId !== null
      ? selectedService.instituteId.code
      : null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a] p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <button
            onClick={() => navigate("/admin/services")}
            className="flex items-center gap-2 text-sm text-gray-500 dark:text-zinc-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors mb-4 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-300" />
            Back to Services
          </button>

          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-zinc-100">
                {selectedService.name}
              </h1>
              <p className="text-sm text-gray-500 dark:text-zinc-500 mt-1">
                Service details and configuration
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                onClick={() => navigate(`/admin/services/${id}/edit`)}
                icon={<Pencil className="w-4 h-4" />}
                className="flex items-center gap-2 rounded-xl h-9 px-4 border-blue-200 text-blue-600 dark:border-blue-800/50 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all"
              >
                Edit
              </Button>
              <Popconfirm
                title="Delete service"
                description={
                  <span className="text-xs text-gray-500">
                    Only inactive services can be deleted.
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

        <div className="bg-white dark:bg-[#111111] rounded-2xl border border-gray-200/80 dark:border-zinc-800/80 shadow-sm overflow-hidden">
          <div className="h-1.5 bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-600" />
          <div className="p-6">
            <DetailRow icon={isPublic ? Globe : Lock} label="Visibility">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                  isPublic
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                    : "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400"
                }`}
              >
                {isPublic ? (
                  <Globe className="w-3 h-3" />
                ) : (
                  <Lock className="w-3 h-3" />
                )}
                {isPublic ? "Public" : "Private"}
              </span>
            </DetailRow>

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

            {selectedService.description && (
              <DetailRow icon={FileText} label="Description">
                <p className="text-gray-600 dark:text-zinc-400 leading-relaxed">
                  {selectedService.description}
                </p>
              </DetailRow>
            )}

            {instituteName && (
              <DetailRow icon={Building2} label="Institute">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-gray-700 dark:text-zinc-300 font-medium">
                    {instituteName}
                  </span>
                  {instituteCode && (
                    <span className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-zinc-800 text-xs text-gray-500 dark:text-zinc-500 font-mono">
                      {instituteCode}
                    </span>
                  )}
                </div>
              </DetailRow>
            )}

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
                  {createdByRole && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-500/10 text-xs text-emerald-600 dark:text-emerald-400 font-medium capitalize">
                      {createdByRole}
                    </span>
                  )}
                </div>
              </DetailRow>
            )}

            <DetailRow icon={CalendarDays} label="Created At">
              <span className="text-gray-700 dark:text-zinc-300">
                {selectedService.createdAt
                  ? new Date(selectedService.createdAt).toLocaleDateString(
                      "en-IN",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      },
                    )
                  : "—"}
              </span>
            </DetailRow>

            {selectedService.updatedAt && (
              <DetailRow icon={CalendarDays} label="Last Updated">
                <span className="text-gray-700 dark:text-zinc-300">
                  {new Date(selectedService.updatedAt).toLocaleDateString(
                    "en-IN",
                    {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    },
                  )}
                </span>
              </DetailRow>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailsPage;
