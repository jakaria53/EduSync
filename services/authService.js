import axios from "axios";

const API_URL = "http://localhost:3000/auth";
// later replace with your NestJS backend URL

// 📌 Register user
export const registerUser = async (data) => {
  try {
    const res = await axios.post(`${API_URL}/register`, data);
    return res.data;
  } catch (error) {
    console.error("Register error:", error);
    throw error;
  }
};

// 📌 Login user
export const loginUser = async (data) => {
  try {
    const res = await axios.post(`${API_URL}/login`, data);

    // save token (important)
    if (res.data?.token) {
      localStorage.setItem("token", res.data.token);
    }

    return res.data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};

// 📌 Logout user
export const logoutUser = () => {
  localStorage.removeItem("token");
};

// 📌 Get token
export const getToken = () => {
  return localStorage.getItem("token");
};

// 📌 Check authentication
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};