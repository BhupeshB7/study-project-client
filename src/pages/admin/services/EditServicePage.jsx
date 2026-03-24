"use client";

import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Pencil, Loader2 } from "lucide-react";
import { Form } from "antd";
import ServiceForm from "../../../components/services/ServiceForm";
import useServiceStore from "../../../store/serviceStore";

const EditServicePage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form] = Form.useForm();
  const { selectedService, isSubmitting, isLoadingList, fetchServiceById, updateService } =
    useServiceStore();

  useEffect(() => {
    fetchServiceById(id);
  }, [id]);

  useEffect(() => {
    if (selectedService) {
      form.setFieldsValue({
        name: selectedService.name,
        description: selectedService.description,
        visibility: selectedService.visibility,
        status: selectedService.status,
      });
    }
  }, [selectedService]);

  const handleFinish = async (values) => {
    try {
      await updateService(id, values);
      toast.success("Service updated successfully");
      navigate("/admin/services");
    } catch (error) {
      toast.error(error.message || "Failed to update service");
    }
  };

  if (isLoadingList || !selectedService) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
          <p className="text-sm text-gray-500 dark:text-zinc-500">Loading service...</p>
        </div>
      </div>
    );
  }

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

          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-100 dark:bg-blue-500/20 rounded-xl">
              <Pencil className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-zinc-100">
                Edit Service
              </h1>
              <p className="text-sm text-gray-500 dark:text-zinc-500">
                Update details for{" "}
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  {selectedService.name}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#111111] rounded-2xl border border-gray-200/80 dark:border-zinc-800/80 shadow-sm p-6">
          <ServiceForm
            form={form}
            onFinish={handleFinish}
            isSubmitting={isSubmitting}
            isEditMode={true}
            onCancel={() => navigate("/admin/services")}
          />
        </div>
      </div>
    </div>
  );
};

export default EditServicePage;
