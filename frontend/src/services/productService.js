
const API_URL = "https://shopease-e-commerce-website-production-675012ed.up.railway.app/api/products";

export const getProducts = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Unable to fetch products.");
  }

  return await response.json();
};
