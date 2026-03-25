"use client";

import React from "react";
import { Form, Input, Select, Button } from "antd";
import { Plus, Trash2, GripVertical, Loader2 } from "lucide-react";

const { Option } = Select;

const STEP_TYPES = [
  { label: "Approval", value: "approval" },
  { label: "Document Upload", value: "document_upload" },
  { label: "Review", value: "review" },
  { label: "Notification", value: "notification" },
  { label: "Auto Assign", value: "auto_assign" },
  { label: "Payment", value: "payment" },
  { label: "Queue Visit", value: "queue_visit" },
];

const ROLES = [
  { label: "Student", value: "STUDENT" },
  { label: "Staff", value: "STAFF" },
  { label: "Admin", value: "ADMIN" },
  { label: "HOD", value: "HOD" },
];

const WorkflowTemplateForm = ({
  form,
  onFinish,
  isSubmitting,
  isEditMode,
  onCancel,
  services = [],
  steps,
  setSteps,
}) => {
  const addStep = () => {
    setSteps((prev) => [
      ...prev,
      { id: Date.now(), name: "", type: undefined, assignToRole: undefined },
    ]);
  };

  const removeStep = (index) => {
    setSteps((prev) => prev.filter((_, i) => i !== index));
  };

  const updateStep = (index, field, value) => {
    setSteps((prev) =>
      prev.map((s, i) => (i === index ? { ...s, [field]: value } : s)),
    );
  };

  const handleSubmit = async (values) => {
    const stepsValid = steps.every(
      (s) => s.name?.trim() && s.type && s.assignToRole,
    );
    if (!stepsValid) {
      return;
    }

    const payload = {
      name: values.name,
      serviceId: values.serviceId,
      description: values.description || undefined,
      steps: steps.map((s, i) => ({
        order: i + 1,
        name: s.name,
        type: s.type,
        assignToRole: s.assignToRole,
      })),
    };

    onFinish(payload);
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      className="space-y-4"
    >
      {/* Service */}
      <Form.Item
        name="serviceId"
        label={
          <span className="text-sm font-semibold text-gray-700 dark:text-zinc-300">
            Service
          </span>
        }
        rules={[{ required: true, message: "Please select a service" }]}
      >
        <Select
          placeholder="Select service..."
          className="w-full"
          size="large"
          showSearch
          optionFilterProp="children"
        >
          {services.map((s) => (
            <Option key={s._id} value={s._id}>
              {s.name}
            </Option>
          ))}
        </Select>
      </Form.Item>

      {/* Template Name */}
      <Form.Item
        name="name"
        label={
          <span className="text-sm font-semibold text-gray-700 dark:text-zinc-300">
            Template Name
          </span>
        }
        rules={[{ required: true, message: "Template name is required" }]}
      >
        <Input
          placeholder="e.g. Bonafide Workflow"
          size="large"
          className="rounded-lg"
        />
      </Form.Item>

      {/* Description */}
      <Form.Item
        name="description"
        label={
          <span className="text-sm font-semibold text-gray-700 dark:text-zinc-300">
            Description{" "}
            <span className="font-normal text-gray-400">(optional)</span>
          </span>
        }
      >
        <Input.TextArea
          placeholder="Describe what this workflow template does..."
          rows={2}
          className="rounded-lg resize-none"
        />
      </Form.Item>

      {/* Steps */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-700 dark:text-zinc-300">
            Steps
            <span className="ml-2 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
              {steps.length}
            </span>
          </span>
        </div>

        {steps.length === 0 && (
          <div className="rounded-xl border-2 border-dashed border-gray-200 dark:border-zinc-800 py-8 text-center">
            <p className="text-sm text-gray-400 dark:text-zinc-600">
              No steps yet. Add your first step below.
            </p>
          </div>
        )}

        <div className="space-y-2">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className="flex items-start gap-3 p-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-900/50 group"
            >
              {/* Step number */}
              <div className="flex items-center gap-2 pt-2 shrink-0">
                <GripVertical className="w-4 h-4 text-gray-300 dark:text-zinc-700" />
                <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
              </div>

              {/* Fields */}
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <p className="text-xs text-gray-400 dark:text-zinc-600 mb-1 font-medium">
                    Step Name
                  </p>
                  <Input
                    placeholder="e.g. Fill Form"
                    value={step.name}
                    onChange={(e) => updateStep(index, "name", e.target.value)}
                    size="middle"
                    className="rounded-lg"
                    status={!step.name?.trim() && step._touched ? "error" : ""}
                  />
                </div>
                <div>
                  <p className="text-xs text-gray-400 dark:text-zinc-600 mb-1 font-medium">
                    Type
                  </p>
                  <Select
                    placeholder="Select type"
                    value={step.type}
                    onChange={(val) => updateStep(index, "type", val)}
                    className="w-full"
                    size="middle"
                  >
                    {STEP_TYPES.map((t) => (
                      <Option key={t.value} value={t.value}>
                        {t.label}
                      </Option>
                    ))}
                  </Select>
                </div>
                <div>
                  <p className="text-xs text-gray-400 dark:text-zinc-600 mb-1 font-medium">
                    Role
                  </p>
                  <Select
                    placeholder="Assign role"
                    value={step.assignToRole}
                    onChange={(val) => updateStep(index, "assignToRole", val)}
                    className="w-full"
                    size="middle"
                  >
                    {ROLES.map((r) => (
                      <Option key={r.value} value={r.value}>
                        {r.label}
                      </Option>
                    ))}
                  </Select>
                </div>
              </div>

              {/* Remove */}
              <button
                type="button"
                onClick={() => removeStep(index)}
                className="pt-2 p-1.5 rounded-lg text-gray-300 dark:text-zinc-700 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 dark:hover:text-red-400 transition-all opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addStep}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 border-dashed border-emerald-200 dark:border-emerald-800/50 text-emerald-600 dark:text-emerald-400 hover:border-emerald-400 dark:hover:border-emerald-600 hover:bg-emerald-50/50 dark:hover:bg-emerald-500/5 transition-all text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Step
        </button>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-100 dark:border-zinc-800/60">
        <Button
          onClick={onCancel}
          className="h-9 px-5 rounded-xl border-gray-200 dark:border-zinc-700 text-gray-600 dark:text-zinc-400 hover:border-gray-300 dark:hover:border-zinc-600 transition-all"
        >
          Cancel
        </Button>
        <Button
          type="primary"
          htmlType="submit"
          loading={isSubmitting}
          disabled={isSubmitting}
          className="h-9 px-6 rounded-xl border-none shadow-md green-gradient-btn flex items-center gap-2"
        >
          {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          {isEditMode ? "Save Changes" : "Save Template"}
        </Button>
      </div>
    </Form>
  );
};

export default WorkflowTemplateForm;
