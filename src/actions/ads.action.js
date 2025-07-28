const SERVER = import.meta.env.VITE_API_URL;

const createANewAd = async (formData) => {
  let response = await fetch(`${SERVER}/ads/`, {
    method: "POST",
    body: formData,
  });

  if (response.status === 403 || response.status === 401) {
    throw new Error("Unauthorized User");
  }

  if (!response.ok) {
    throw new Error("Failed to upload new Ad");
  }

  let data = await response.json();
  console.log(data);
  return data;
};

const fetchAllAds = async () => {
  let response = await fetch(`${SERVER}/ads/all`);

  if (response.status === 403 || response.status === 401) {
    throw new Error("Unauthorized User");
  }

  if (!response.ok) {
    throw new Error("Failed to upload new Ad");
  }

  let { data } = await response.json();
  return data;
};

const toggleAdActiveStatus = async (id) => {
  let response = await fetch(`${SERVER}/ads/toggle/${id}`, {
    method: "PATCH",
  });

  if (response.status === 403 || response.status === 401) {
    throw new Error("Unauthorized User");
  }

  if (!response.ok) {
    throw new Error("Failed to switch active status");
  }

  let { data } = await response.json();
  return data;
};

const pushANotification = async (formData) => {
  try {
    let response = await fetch(`${SERVER}/ads/push-notification`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Failed to send notification");
    }

    let { data } = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

export { createANewAd, fetchAllAds, toggleAdActiveStatus, pushANotification };
