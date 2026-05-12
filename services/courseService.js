import axios from "axios";

const API_URL = "http://localhost:3000/courses";
// later replace with your NestJS backend URL

// 📌 Get all courses
export const getCourses = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (error) {
    console.error("Error fetching courses:", error);
    throw error;
  }
};

// 📌 Get course by ID
export const getCourseById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching course:", error);
    throw error;
  }
};

// 📌 Create course (Admin/Teacher)
export const createCourse = async (data) => {
  try {
    const res = await axios.post(API_URL, data);
    return res.data;
  } catch (error) {
    console.error("Error creating course:", error);
    throw error;
  }
};

// 📌 Update course
export const updateCourse = async (id, data) => {
  try {
    const res = await axios.put(`${API_URL}/${id}`, data);
    return res.data;
  } catch (error) {
    console.error("Error updating course:", error);
    throw error;
  }
};

// 📌 Delete course
export const deleteCourse = async (id) => {
  try {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
  } catch (error) {
    console.error("Error deleting course:", error);
    throw error;
  }
};