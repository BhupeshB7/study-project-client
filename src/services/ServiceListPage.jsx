import React, { useEffect } from "react";
import useServiceStore from "../../../store/serviceStore";

const ServiceListPage = () => {
  const { list, fetchServices, isLoadingList } = useServiceStore();

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div>
      <h1>Services</h1>

      {isLoadingList && <p>Loading...</p>}

      {!isLoadingList &&
        list.map((service) => (
          <div key={service.id}>
            {service.name}
          </div>
        ))}
    </div>  );
};

export default ServiceListPage;
