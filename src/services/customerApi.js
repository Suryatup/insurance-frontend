import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8091/api",
});

// 🔥 Automatically attach token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // or sessionStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;

// ---------------- Customers ----------------

export const getAllCustomers = () =>
  API.get("/customers").then(res => res.data);

export const createCustomer = (customer) =>
  API.post("/customers", customer).then(res => res.data);

export const updateCustomer = (id, customer) =>
  API.put(`/customers/${id}`, customer).then(res => res.data);

export const deleteCustomer = (id) =>
  API.delete(`/customers/${id}`).then(res => res.data);

// ---------------- Files ----------------

export const uploadCustomerFile = async (customerId, file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await API.post(
    `/files/upload/${customerId}`,
    formData
  );

  return res.data;
};

// ---------------- TODO ----------------

export const getTodos = () =>
  API.get("/todos").then(res => res.data);

export const createTodo = (title) =>
  API.post("/todos", { title }).then(res => res.data);

export const deleteTodo = (id) =>
  API.delete(`/todos/${id}`);

export const toggleTodo = (id, completed) =>
  API.put(`/todos/${id}`, { completed });
