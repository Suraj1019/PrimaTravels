const SERVER = import.meta.env.VITE_API_URL;

const addNewRegion = async (regionData) => {
  try {
    const response = await fetch(`${SERVER}/region/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(regionData),
    });

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized User");
    }

    if (response.status === 409) {
      throw new Error("Region with the same details already exists");
    }
    if (!response.ok) {
      throw new Error("Failed to create a new region");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(error.message || "Failed to create a new region");
  }
};

const fetchRegions = async () => {
  try {
    const response = await fetch(`${SERVER}/region/all`);
    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized User");
    }

    if (!response.ok) {
      throw new Error("Failed to fetch regions");
    }
    const { data } = await response.json();
    return data;
  } catch (error) {
    throw new Error(error.message || "Failed to fetch regions");
  }
};

const fetchRegionDetails = async (id) => {
  try {
    const response = await fetch(`${SERVER}/region/${id}`);

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized User");
    }

    if (response.status === 409) {
      throw new Error("Region with the same details already exists");
    }

    if (!response.ok) {
      throw new Error("Failed to create a new region");
    }

    const { data } = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

const updateRegionDetails = async (formdata, id) => {
  try {
    const response = await fetch(`${SERVER}/region/${id}`, {
      method: "PATCH",
      body: JSON.stringify(formdata),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized User");
    }

    if (!response.ok) {
      throw new Error("Failed to update region details!");
    }

    const { data } = await response.json();
    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

const deleteOneRegion = async (id) => {
  try {
    let response = await fetch(`${SERVER}/region/${id}`, {
      method: "DELETE",
    });

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized User");
    }

    if (!response.ok) {
      throw new Error("Failed to delete region details!");
    }

    let { data } = await response.json();
    return data;
  } catch (error) {
    throw new Error(error.message || "Failed to delete region!");
  }
};

export {
  addNewRegion,
  fetchRegions,
  updateRegionDetails,
  fetchRegionDetails,
  deleteOneRegion,
};
