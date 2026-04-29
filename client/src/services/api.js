import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/transactions"
});

export const getTransactions = () => API.get("/all");
export const addTransaction = (data) => API.post("/add", data);