const SERVER = import.meta.env.VITE_API_URL;
const getComplaints = async (
  currentPage,
  userType,
  status,
  startDate,
  endDate,
  resolutionLevel
) => {
  try {
    const baseUrl = `${SERVER}/complaint/?`;
    let url = baseUrl;

    if (currentPage) {
      url += `page=${currentPage}&`;
    }

    if (userType) {
      url += `user=${userType}&`;
    }

    if (status) {
      url += `status=${status}&`;
    }

    if (startDate) {
      url += `start=${startDate}&`;
    }

    if (endDate) {
      url += `end=${endDate}`;
    }

    if (resolutionLevel) {
      url += `resolutionLevel=${resolutionLevel}`;
    }

    // Remove the last '&' if present
    if (url.endsWith("&")) {
      url = url.slice(0, -1);
    }
    let response = await fetch(url);

    if (response.status === 404) {
      throw new Error("No complaints found");
    }

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized user");
    }

    if (!response.ok) {
      throw new Error("Failed to fetch complaints");
    }

    let { data, totalPages } = await response.json();
    return { data, totalPages };
  } catch (error) {
    throw new Error(error.message);
  }
};

const getComplaintById = async (complaintId) => {
  try {
    const response = await fetch(`${SERVER}/complaint/${complaintId}`);

    if (response.status === 404) {
      throw new Error("Complaint not found");
    }

    if (response.status === 403) {
      throw new Error("Unauthorized user!");
    }

    if (!response.ok) {
      throw new Error("Failed to fetch complaint");
    }
    const { data } = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

const fetchComplaintActionById = async (complaintId) => {
  try {
    const response = await fetch(`${SERVER}/complaint/action/${complaintId}`);

    if (response.status === 404) {
      throw new Error("Complaint not found");
    }

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized user!");
    }

    if (!response.ok) {
      throw new Error("Failed to fetch complaint");
    }
    const { data } = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

const updateComplaintAction = async (complaintId, FormData) => {
  try {
    if (!complaintId) {
      throw new Error("Complaint id must be provided");
    }
    const response = await fetch(`${SERVER}/complaint/action/${complaintId}`, {
      headers: {
        "Content-type": "application/json",
      },
      method: "PATCH",
      body: JSON.stringify(FormData),
    });

    if (response.status === 404) {
      throw new Error("Complaint not found");
    }

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized user!");
    }

    if (!response.ok) {
      throw new Error("Failed to fetch complaint");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export {
  getComplaints,
  getComplaintById,
  fetchComplaintActionById,
  updateComplaintAction,
};
