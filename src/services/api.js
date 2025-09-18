// src/services/api.js
import axios from "axios";

const API_BASE = "http://localhost:8080/api/covid"; 
// 🔹 Replace localhost with your deployed backend URL if needed

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

// Get all records
export const fetchAllData = () => api.get("/all");

// Get record by country
export const fetchByCountry = (countryName) => api.get(`/country/${countryName}`);

// Save a single recordww
export const saveData = (data) => api.post("/save", data);

// Save multiple records
export const saveAllData = (dataList) => api.post("/saveAll", dataList);
