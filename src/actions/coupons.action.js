const SERVER = import.meta.env.VITE_API_URL;

const createNewCoupon = async (formData) => {
  try {
    let response = await fetch(`${SERVER}/coupon/`, {
      method: "POST",
      body: JSON.stringify(formData),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status === 403 || response.status === 403) {
      throw new Error("Unauthorized User!");
    }

    if (!response.ok) {
      throw new Error("Failed to create new coupon");
    }
    let { data } = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to create new coupon");
  }
};

const fetchCouponList = async () => {
  try {
    let response = await fetch(`${SERVER}/coupon/all`);

    if (response.status === 403 || response.status === 403) {
      throw new Error("Unauthorized user");
    }

    if (!response.ok) {
      throw new Error("Failed to create new coupon");
    }

    let { data } = await response.json();
    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export { createNewCoupon, fetchCouponList };
