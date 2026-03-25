"use client";

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Plus } from "lucide-react";
import { Form } from "antd";
import useWorkflowTemplateStore from "../../../store/workflowTemplateStore";
import useServiceStore from "../../../store/serviceStore";
import WorkflowTemplateForm from "../../../components/workflow/WorkFlowForm";

const CreateWorkflowTemplatePage = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [steps, setSteps] = useState([]);
  const { createTemplate, isSubmitting } = useWorkflowTemplateStore();
  const { activeServices: services, fetchActiveServices } = useServiceStore();

  useEffect(() => {
    fetchActiveServices();
  }, []);

  const handleFinish = async (payload) => {
    try {
      await createTemplate(payload);
      toast.success("Workflow template created successfully");
      navigate("/admin/workflow-templates");
    } catch (error) {
      toast.error(error.message || "Failed to create template");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a] p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <button
            onClick={() => navigate("/admin/workflow-templates")}
            className="flex items-center gap-2 text-sm text-gray-500 dark:text-zinc-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors mb-4 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-300" />
            Back to Workflow Templates
          </button>

          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-100 dark:bg-emerald-500/20 rounded-xl">
              <Plus className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-zinc-100">
                Create Workflow Template
              </h1>
              <p className="text-sm text-gray-500 dark:text-zinc-500">
                Define steps for a service approval workflow
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#111111] rounded-2xl border border-gray-200/80 dark:border-zinc-800/80 shadow-sm p-6">
          <WorkflowTemplateForm
            form={form}
            onFinish={handleFinish}
            isSubmitting={isSubmitting}
            isEditMode={false}
            onCancel={() => navigate("/admin/workflow-templates")}
            services={services}
            steps={steps}
            setSteps={setSteps}
          />
        </div>
      </div>
    </div>
  );
};

export default CreateWorkflowTemplatePage;
