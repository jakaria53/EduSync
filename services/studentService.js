import axios from "axios";

const API_URL = "http://localhost:3000/students";


export const getStudents = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (error) {
    console.error("Error fetching students:", error);
    throw error;
  }
};


export const getStudentById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching student:", error);
    throw error;
  }
};

// 📌 Create student (Admin registration)
export const createStudent = async (data) => {
  try {
    const res = await axios.post(API_URL, data);
    return res.data;
  } catch (error) {
    console.error("Error creating student:", error);
    throw error;
  }
};

// 📌 Update student
export const updateStudent = async (id, data) => {
  try {
    const res = await axios.put(`${API_URL}/${id}`, data);
    return res.data;
  } catch (error) {
    console.error("Error updating student:", error);
    throw error;
  }
};

// 📌 Delete student
export const deleteStudent = async (id) => {
  try {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
  } catch (error) {
    console.error("Error deleting student:", error);
    throw error;
  }
};