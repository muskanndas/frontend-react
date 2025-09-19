import React, { useEffect, useState } from "react";
import { fetchAllCleanData } from "../services/api";
import Pagination from "../components/Pagination";
import LineChartComp from "../components/charts/LineChartComp"; // ✅ use your existing chart

export default function CovidCleanComplete() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);

  // Filters
  const [country, setCountry] = useState("");
  const [province, setProvince] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await fetchAllCleanData();
      setData(res.data);
      setFilteredData(res.data); // initial = full dataset
    } catch (err) {
      console.error("API Error:", err);
    }
  };

  // Unique country + province list
  const countries = [...new Set(data.map((d) => d.countryRegion))].sort();
  const provinces = [...new Set(data
    .filter((d) => (country ? d.countryRegion === country : true))
    .map((d) => d.provinceState)
    .filter((p) => p))].sort();

  // Apply filters
  const applyFilters = () => {
    let temp = [...data];
    if (country) temp = temp.filter((d) => d.countryRegion === country);
    if (province) temp = temp.filter((d) => d.provinceState === province);
    setFilteredData(temp);
    setCurrentPage(1);
  };

  // Pagination
  const startIndex = (currentPage - 1) * pageSize;
  const currentData = filteredData.slice(startIndex, startIndex + pageSize);

  // Prepare chart data (date vs confirmed/deaths/recovered)
  const chartData = filteredData.map((row) => ({
    date: row.date,
    confirmed: row.confirmed,
    deaths: row.deaths,
    recovered: row.recovered,
  }));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Covid Clean Data</h1>

      {/* 🔹 Filters */}
      <div className="flex gap-4 mb-4">
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="border px-2 py-1"
        >
          <option value="">All Countries</option>
          {countries.map((c, idx) => (
            <option key={idx} value={c}>{c}</option>
          ))}
        </select>

        <select
          value={province}
          onChange={(e) => setProvince(e.target.value)}
          className="border px-2 py-1"
          disabled={!country}
        >
          <option value="">All Provinces</option>
          {provinces.map((p, idx) => (
            <option key={idx} value={p}>{p}</option>
          ))}
        </select>

        <button
          onClick={applyFilters}
          className="px-4 py-1 bg-blue-500 text-white rounded"
        >
          Apply
        </button>
      </div>

      {/* 🔹 Chart Section */}
      {chartData.length > 0 && (
        <div className="mb-6">
          <LineChartComp data={chartData} xKey="date" yKey="confirmed" />
        </div>
      )}

      {/* 🔹 Data Table */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th>Country</th>
            <th>Province</th>
            <th>Date</th>
            <th>Confirmed</th>
            <th>Deaths</th>
            <th>Recovered</th>
          </tr>
        </thead>
        <tbody>
          {currentData.map((row) => (
            <tr key={row.id} className="border-b">
              <td>{row.countryRegion}</td>
              <td>{row.provinceState || "-"}</td>
              <td>{row.date}</td>
              <td>{row.confirmed}</td>
              <td>{row.deaths}</td>
              <td>{row.recovered}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 🔹 Pagination */}
      <Pagination
        currentPage={currentPage}
        totalCount={filteredData.length}
        pageSize={pageSize}
        onPageChange={(page) => setCurrentPage(page)}
      />
    </div>
  );
}
