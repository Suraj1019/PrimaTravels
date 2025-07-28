const SERVER = import.meta.env.VITE_API_URL;

const getDashboardData = async () => {
  try {
    let response = await fetch(`${SERVER}/admin/dashboard`);

    if (response.status === 401 || response.status === 403) {
      throw new Error("Unauthorized user");
    }

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    let { data } = await response.json();
    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

const getRecentItems = async () => {
  try {
    let response = await fetch(`${SERVER}/dashboard/latest-items`, {
      method: "GET",
    });

    if (response.status === 401 || response.status === 403) {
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

const getChartData = async (year) => {
  try {
    let response = await fetch(
      `${SERVER}/dashboard/monthwise-income?year=${year}`,
      {
        method: "GET",
      }
    );

    if (response.status === 401 || response.status === 403) {
      throw new Error("Unauthorized user");
    }

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    let data = await response.json();

    return data.data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export { getDashboardData, getRecentItems, getChartData };
