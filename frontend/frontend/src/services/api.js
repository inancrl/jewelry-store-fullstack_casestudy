import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const getProducts = async () => {
  try {
    const response = await axios.get(`${API_URL}/products`);
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

export const getProductById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/products/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
};

export const filterByPrice = async (min, max) => {
  try {
    const response = await axios.get(`${API_URL}/filter/price`, {
      params: { min, max }
    });
    return response.data;
  } catch (error) {
    console.error('Error filtering by price:', error);
    throw error;
  }
};