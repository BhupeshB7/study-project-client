"use client";

import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Plus } from "lucide-react";
import { Form } from "antd";
import ServiceForm from "../../../components/services/ServiceForm";
import useServiceStore from "../../../store/serviceStore";

const CreateServicePage = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const { createService, isSubmitting } = useServiceStore();

  const handleFinish = async (values) => {
    try {
      const res = await createService(values);
      console.log("Service created:", res);
      toast.success("Service created successfully");
      navigate("/admin/services");
    } catch (error) {
      toast.error(error.message || "Failed to create service");
    }
  };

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
            <div className="p-2.5 bg-emerald-100 dark:bg-emerald-500/20 rounded-xl">
              <Plus className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-zinc-100">
                Create Service
              </h1>
              <p className="text-sm text-gray-500 dark:text-zinc-500">
                Add a new academic service to the platform
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#111111] rounded-2xl border border-gray-200/80 dark:border-zinc-800/80 shadow-sm p-6">
          <ServiceForm
            form={form}
            onFinish={handleFinish}
            isSubmitting={isSubmitting}
            isEditMode={false}
            onCancel={() => navigate("/admin/services")}
          />
        </div>
      </div>
    </div>
  );
};

export default CreateServicePage;
