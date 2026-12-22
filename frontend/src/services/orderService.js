
const API_URL = "http://localhost:5000";

export const placeOrder = async (customer, cartItems, userId) => {
  try {
    const response = await fetch(`${API_URL}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...customer,
        userId,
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
