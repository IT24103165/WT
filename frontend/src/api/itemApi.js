import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export const getItems = () => API.get("/items");
export const getItemById = (id) => API.get(`/items/${id}`);
export const createItem = async (itemData) => {
  try {
    const res = await API.post("/items", itemData);
    return res;
  } catch (error) {
    console.error("CREATE ERROR:", error.response?.data || error.message);
    throw error;
  }
};
export const updateItem = (id, itemData) => API.put(`/items/${id}`, itemData);
export const deleteItem = (id) => API.delete(`/items/${id}`);

export default API;