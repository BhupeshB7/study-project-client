"use client";

import React from "react";
import { Form, Input, Select, Button } from "antd";
import { cn } from "@/lib/utils";

const { TextArea } = Input;
const { Option } = Select;

const ServiceForm = ({
  form,
  onFinish,
  isSubmitting,
  isEditMode = false,
  onCancel,
}) => {
  return (
    <Form
      form={form}
      onFinish={onFinish}
      layout="vertical"
      className="space-y-2"
      initialValues={{
        visibility: "public",
        ...(isEditMode && { status: "active" }),
      }}
    >
      <Form.Item
        name="name"
        label={
          <span className="text-sm font-semibold text-gray-700 dark:text-zinc-300">
            Service Name
          </span>
        }
        rules={[
          { required: true, message: "Service name is required" },
          { min: 2, message: "Name must be at least 2 characters" },
          { max: 150, message: "Name cannot exceed 150 characters" },
        ]}
      >
        <Input
          size="large"
          placeholder="e.g. Library Access, Lab Registration"
          disabled={isSubmitting}
          className="custom-green-input rounded-xl"
        />
      </Form.Item>

      <Form.Item
        name="description"
        label={
          <span className="text-sm font-semibold text-gray-700 dark:text-zinc-300">
            Description{" "}
            <span className="font-normal text-gray-400 dark:text-zinc-600">
              (optional)
            </span>
          </span>
        }
        rules={[
          { max: 500, message: "Description cannot exceed 500 characters" },
        ]}
      >
        <TextArea
          rows={4}
          placeholder="Briefly describe what this service offers..."
          disabled={isSubmitting}
          showCount
          maxLength={500}
          className="custom-green-input rounded-xl resize-none"
        />
      </Form.Item>

      <div
        className={cn("grid gap-4", isEditMode ? "grid-cols-2" : "grid-cols-1")}
      >
        <Form.Item
          name="visibility"
          label={
            <span className="text-sm font-semibold text-gray-700 dark:text-zinc-300">
              Visibility
            </span>
          }
          rules={[{ required: true, message: "Visibility is required" }]}
        >
          <Select
            size="large"
            disabled={isSubmitting}
            placeholder="Select visibility"
          >
            <Option value="public">Public</Option>
            <Option value="private">Private</Option>
          </Select>
        </Form.Item>

        {isEditMode && (
          <Form.Item
            name="status"
            label={
              <span className="text-sm font-semibold text-gray-700 dark:text-zinc-300">
                Status
              </span>
            }
            rules={[{ required: true, message: "Status is required" }]}
          >
            <Select
              size="large"
              disabled={isSubmitting}
              placeholder="Select status"
            >
              <Option value="active">Active</Option>
              <Option value="inactive">Inactive</Option>
            </Select>
          </Form.Item>
        )}
      </div>

      <div className="flex items-center justify-end gap-3 pt-4">
        <Button
          onClick={onCancel}
          disabled={isSubmitting}
          size="large"
          className="rounded-xl px-6 h-11 font-medium text-gray-600 dark:text-zinc-400 border-gray-200 dark:border-zinc-800 hover:border-emerald-400 hover:text-emerald-600 transition-all"
        >
          Cancel
        </Button>
        <Button
          type="primary"
          htmlType="submit"
          size="large"
          loading={isSubmitting}
          className="rounded-xl px-8 h-11 border-none shadow-md green-gradient-btn font-medium"
        >
          {isSubmitting
            ? isEditMode
              ? "Saving..."
              : "Creating..."
            : isEditMode
              ? "Save Changes"
              : "Create Service"}
        </Button>
      </div>
    </Form>
  );
};

export default ServiceForm;
