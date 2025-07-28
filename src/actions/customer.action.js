const SERVER = import.meta.env.VITE_API_URL;

const getCustomers = async (currentPage) => {
  try {
    const response = await fetch(`${SERVER}/customer/list/${currentPage}`);

    if (response.status === 404) {
      throw new Error("No customer found");
    }

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized user");
    }

    if (!response.ok) {
      throw new Error("Failed to fetch customers");
    }
    const result = await response.json();
    return result;
  } catch (error) {
    throw new Error(error.message);
  }
};

const getCustomerById = async (id) => {
  try {
    let response = await fetch(`${SERVER}/customer/details/${id}`);

    if (response.status === 404) {
      throw new Error("Customer not found");
    }

    if (response.status === 403 || response.status === 401) {
      throw new Error("Unauthorized user");
    }

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    let data = await response.json();
    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export { getCustomers, getCustomerById };
