import axios from "axios";

const API_URL = "http://localhost:3000/assignments"; 
// later replace with your NestJS backend URL

// 📌 Get all assignments
export const getAssignments = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (error) {
    console.error("Error fetching assignments:", error);
    throw error;
  }
};

// 📌 Get single assignment by ID
export const getAssignmentById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching assignment:", error);
    throw error;
  }
};

// 📌 Create new assignment
export const createAssignment = async (data) => {
  try {
    const res = await axios.post(API_URL, data);
    return res.data;
  } catch (error) {
    console.error("Error creating assignment:", error);
    throw error;
  }
};

// 📌 Update assignment
export const updateAssignment = async (id, data) => {
  try {
    const res = await axios.put(`${API_URL}/${id}`, data);
    return res.data;
  } catch (error) {
    console.error("Error updating assignment:", error);
    throw error;
  }
};

// 📌 Delete assignment
export const deleteAssignment = async (id) => {
  try {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
  } catch (error) {
    console.error("Error deleting assignment:", error);
    throw error;
  }
};