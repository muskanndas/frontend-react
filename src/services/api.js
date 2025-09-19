// src/services/api.js
import axios from "axios";

const API_BASE = "http://localhost:8080"; 

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

// ========== CountryWiseLatest ==========
export const fetchAllData = () => api.get("/api/country-wise-latest");
export const fetchByCountry = (countryName) => api.get(`/api/country-wise-latest/${countryName}`);
export const saveData = (data) => api.post("/api/country-wise-latest", data);
export const saveAllData = (dataList) => api.post("/api/country-wise-latest/saveAll", dataList);


// ========== CovidClean ==========
export const fetchAllCleanData = () => api.get("/api/clean/all");
export const fetchByCountryAndProvince = (country, province) =>
  api.get(`/api/clean/country/${country}/${province}`);
export const saveCleanData = (data) => api.post("/api/clean/save", data);
export const saveAllCleanData = (dataList) => api.post("/api/clean/saveAll", dataList);


// ✅ DailyWise APIs
export const fetchDailyWiseAll = () => api.get("/api/dailywise/all");

export const fetchDailyWiseByDate = (date) =>
  api.get(`/api/dailywise/date/${date}`);

export const addDailyWiseRecord = (record) =>
  api.post("/api/dailywise/add", record);

export const updateDailyWiseRecord = (id, record) =>
  api.put(`/api/dailywise/update/${id}`, record);


export const fetchAllFullGrouped = () => api.get("/api/full/all");
export const fetchFullGroupedByDate = (date) => api.get(`/api/full/date/${date}`);
export const fetchFullGroupedByCountry = (country) => api.get(`/api/full/country/${country}`);
export const fetchFullGroupedByRegion = (region) => api.get(`/api/full/region/${region}`);