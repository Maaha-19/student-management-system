import axios from 'axios';
const API_URL = 'http://localhost:8080/api/students';
export const getAllStudents = () => axios.get(API_URL);
export const createStudent = (s) => axios.post(API_URL, s);
export const updateStudent = (id, s) => axios.put(`${API_URL}/${id}`, s);
export const deleteStudent = (id) => axios.delete(`${API_URL}/${id}`);
export const searchStudents = (name) => axios.get(`${API_URL}/search?name=${name}`);
