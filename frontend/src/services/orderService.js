
const API_URL = "https://shopease-e-commerce-website-production-675012ed.up.railway.app";

export const placeOrder = async (customer, cartItems) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("Please login before placing an order.");
    }

    const response = await fetch(`${API_URL}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        ...customer,
        items: cartItems,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to place order.");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
