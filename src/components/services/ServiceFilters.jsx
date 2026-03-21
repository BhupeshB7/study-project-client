import React from "react";

const ServiceFilters = ({ filters, onChange }) => {
  return (
    <div className="flex gap-4 mb-4">

      {/* Search */}
      <input
        type="text"
        placeholder="Search services..."
        value={filters.search}
        onChange={(e) =>
          onChange({ search: e.target.value })
        }
        className="border p-2 rounded"
      />

      {/* Status Filter */}
      <select
        value={filters.status}
        onChange={(e) =>
          onChange({ status: e.target.value })
        }
        className="border p-2 rounded"
      >
        <option value="all">All Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>

      {/* Visibility Filter */}
      <select
        value={filters.visibility}
        onChange={(e) =>
          onChange({ visibility: e.target.value })
        }
        className="border p-2 rounded"
      >
        <option value="all">All Visibility</option>
        <option value="public">Public</option>
        <option value="private">Private</option>
      </select>

    </div>
  );
};

export default ServiceFilters;
