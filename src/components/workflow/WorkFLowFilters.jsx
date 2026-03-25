import React from "react";
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { Select } from "antd";

const { Option } = Select;

const WorkflowTemplateFilters = ({
  filters = {},
  sort = { field: "createdAt", dir: "desc" },
  onFilterChange,
  onSortChange,
}) => {
  const sortOptions = [
    { label: "Newest First", value: "createdAt__desc" },
    { label: "Oldest First", value: "createdAt__asc" },
    { label: "Name A-Z", value: "name__asc" },
    { label: "Name Z-A", value: "name__desc" },
    { label: "Steps (Low to High)", value: "stepsCount__asc" },
    { label: "Steps (High to Low)", value: "stepsCount__desc" },
  ];

  const currentSortValue =
    sort && sort.field && sort.dir
      ? `${sort.field}__${sort.dir}`
      : "createdAt__desc";

  return (
    <div className="p-4 border-b border-gray-100 dark:border-zinc-800/60 flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-zinc-500" />
        <input
          type="text"
          placeholder="Search templates..."
          value={filters.search || ""}
          onChange={(e) => onFilterChange({ search: e.target.value })}
          className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 placeholder-gray-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all"
        />
      </div>

      <div className="flex gap-2 flex-wrap">
        <Select
          value={filters.status || "all"}
          onChange={(val) => onFilterChange({ status: val })}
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
          value={filters.serviceId || "all"}
          onChange={(val) => onFilterChange({ serviceId: val })}
          className="w-48"
          size="middle"
          suffixIcon={
            <SlidersHorizontal className="w-3.5 h-3.5 text-gray-400" />
          }
          showSearch
          placeholder="Filter by service"
          filterOption={(input, option) =>
            option.children.toLowerCase().includes(input.toLowerCase())
          }
        >
          <Option value="all">All Services</Option>
        </Select>

        <Select
          value={currentSortValue}
          onChange={(val) => {
            const [field, dir] = val.split("__");
            onSortChange({ field, dir });
          }}
          className="w-44"
          size="middle"
          suffixIcon={<ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />}
        >
          {sortOptions.map((o) => (
            <Option key={o.value} value={o.value}>
              {o.label}
            </Option>
          ))}
        </Select>
      </div>
    </div>
  );
};

export default WorkflowTemplateFilters;
