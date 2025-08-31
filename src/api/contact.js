import axiosInstance from './axiosInstance';

export const sendContactForm = async (formData) => {
  const response = await axiosInstance.post('/contact', formData);
  return response.data;
};