const SERVER = import.meta.env.VITE_API_URL;

const fetchRideServices = async (query) => {
  try {
    let url = query
      ? `${SERVER}/service/all/?name=${query}`
      : `${SERVER}/service/all`;
    const response = await fetch(url);

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized user");
    }

    if (!response.ok) {
      throw new Error("Failed to fetch services");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching services:", error);
    throw error;
  }
};

const fetchServiceById = async (id) => {
  try {
    const response = await fetch(`${SERVER}/service/${id}`);

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized user");
    }

    if (!response.ok) {
      throw new Error("Failed to fetch service by ID");
    }

    const { data } = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching service by ID:", error);
    throw error;
  }
};

const createService = async (formData) => {
  try {
    const response = await fetch(`${SERVER}/service/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized user");
    }

    if (response.status === 409) {
      throw new Error("Service already exist with same name in this category!");
    }

    if (!response.ok) {
      throw new Error("Failed to create service");
    }

    const { data } = await response.json();
    return data;
  } catch (error) {
    console.error("Error creating service:", error);
    throw new Error("Failed to create service");
  }
};

const updateRideService = async (id, formData) => {
  try {
    const response = await fetch(`${SERVER}/service/${id}`, {
      method: "PATCH",
      body: JSON.stringify(formData),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized user");
    }

    if (!response.ok) {
      throw new Error("Failed to update ride service");
    }

    const { data } = await response.json();
    return data;
  } catch (error) {
    console.error("Error updating ride service:", error);
    throw error;
  }
};

const deleteService = async (id) => {
  try {
    const response = await fetch(`${SERVER}/service/${id}`, {
      method: "DELETE",
    });

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized user");
    }

    if (!response.ok) {
      throw new Error("Failed to delete service");
    }

    return true;
  } catch (error) {
    console.error("Error deleting service:", error);
    throw error;
  }
};

const fetchServiceCategoryList = async () => {
  try {
    let response = await fetch(`${SERVER}/service/category/all`);

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized user");
    }

    if (!response.ok) {
      throw new Error("Failed to fetch services");
    }

    let { data } = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching services:", error);
    throw error;
  }
};

const fetchCategoriesWithServices = async () => {
  try {
    let response = await fetch(`${SERVER}/service/category-with-services`);
    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized user");
    }
    if (!response.ok) {
      throw new Error("Failed to fetch services");
    }

    let { data } = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching services:", error);
    throw new Error("Failed to fetch services");
  }
};

const createServiceCategory = async (formData) => {
  try {
    let response = await fetch(`${SERVER}/service/category`, {
      method: "POST",
      body: JSON.stringify(formData),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized user");
    }

    if (!response.ok) {
      throw new Error("Failed to create service category");
    }

    let { data } = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching services:", error);
    throw error;
  }
};

const deleteServiceCategory = async (id) => {
  try {
    let response = await fetch(`${SERVER}/service/category/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized user");
    }

    if (!response.ok) {
      throw new Error("Failed to delete service category");
    }
    let data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error deleting service category:", error);
    throw new Error("Failed to delete service category");
  }
};

export {
  fetchCategoriesWithServices,
  fetchServiceCategoryList,
  createServiceCategory,
  deleteServiceCategory,
  fetchRideServices,
  fetchServiceById,
  deleteService,
  updateRideService,
  createService,
};
