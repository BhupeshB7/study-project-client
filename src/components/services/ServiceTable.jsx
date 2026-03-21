import React from "react";

const ServiceTable = ({ services, onEdit, onDelete }) => {
  if (!services || services.length === 0) {
    return <p>No services found.</p>;
  }

  return (
    <table className="min-w-full border border-gray-200 mt-4">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2 border">Name</th>
          <th className="p-2 border">Visibility</th>
          <th className="p-2 border">Status</th>
          <th className="p-2 border">Actions</th>
        </tr>
      </thead>

      <tbody>
        {services.map((service) => (
          <tr key={service.id}>
            <td className="p-2 border">{service.name}</td>
            <td className="p-2 border">{service.visibility}</td>
            <td className="p-2 border">{service.status}</td>

            <td className="p-2 border space-x-2">
              <button
                onClick={() => onEdit(service)}
                className="bg-blue-500 text-white px-2 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => onDelete(service.id)}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ServiceTable;
