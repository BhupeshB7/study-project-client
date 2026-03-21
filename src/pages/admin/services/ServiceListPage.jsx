import React, { useEffect } from "react";
import useServiceStore from "../../../store/serviceStore";
import ServiceTable from "../../../components/services/ServiceTable";

function ServiceListPage() {

  const {
    list, fetchServices, deleteService, isLoadingList
  } = useServiceStore();

  // Load services when page opens
  useEffect(() => {
    fetchServices();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (!confirmDelete) return;

    try {
      await deleteService(id);
    } catch (error) {
      console.error(error.message);
      alert("Delete failed");
    }
  };

  const handleEdit = (service) => {
    console.log("Edit service:", service);
    // Later we will navigate to edit page
  };

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Services
      </h1>

      {isLoadingList ? (
        <p>Loading services...</p>
      ) : (
        <ServiceTable
          services={list}
          onEdit={handleEdit}
          onDelete={handleDelete} />
      )}

    </div>
  );
}

export default ServiceListPage;
