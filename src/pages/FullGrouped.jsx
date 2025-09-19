import React, { useEffect, useState } from "react";
import {
  fetchAllFullGrouped,
  fetchFullGroupedByDate,
  fetchFullGroupedByCountry,
  fetchFullGroupedByRegion,
} from "../services/api";
import Pagination from "../components/Pagination";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer,
} from "recharts";

export default function FullGrouped() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filter, setFilter] = useState({ date: "", country: "", region: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Fetch all data on mount
  useEffect(() => {
    fetchAllFullGrouped()
      .then((res) => {
        setData(res.data);
        setFiltered(res.data);
      })
      .catch((err) => console.error("API Error:", err));
  }, []);

  // Apply filters
  const applyFilters = () => {
    if (filter.date) {
      fetchFullGroupedByDate(filter.date)
        .then((res) => setFiltered(res.data))
        .catch(() => setFiltered([]));
    } else if (filter.country) {
      fetchFullGroupedByCountry(filter.country)
        .then((res) => setFiltered(res.data))
        .catch(() => setFiltered([]));
    } else if (filter.region) {
      fetchFullGroupedByRegion(filter.region)
        .then((res) => setFiltered(res.data))
        .catch(() => setFiltered([]));
    } else {
      setFiltered(data);
    }
    setCurrentPage(1);
  };

  // Pagination
  const startIndex = (currentPage - 1) * pageSize;
  const currentPageData = filtered.slice(startIndex, startIndex + pageSize);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Full Grouped Data</h1>

      {/* 🔹 Filters */}
      <div className="flex flex-wrap gap-4 mb-4">
        <input
          type="date"
          value={filter.date}
          onChange={(e) => setFilter({ ...filter, date: e.target.value })}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Country"
          value={filter.country}
          onChange={(e) => setFilter({ ...filter, country: e.target.value })}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Region"
          value={filter.region}
          onChange={(e) => setFilter({ ...filter, region: e.target.value })}
          className="border p-2 rounded"
        />
        <button
          onClick={applyFilters}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Apply Filters
        </button>
      </div>

      {/* 🔹 Table */}
      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Country</th>
              <th className="p-2 border">Region</th>
              <th className="p-2 border">Confirmed</th>
              <th className="p-2 border">Deaths</th>
              <th className="p-2 border">Recovered</th>
              <th className="p-2 border">Active</th>
            </tr>
          </thead>
          <tbody>
            {currentPageData.map((row) => (
              <tr key={row.id} className="border">
                <td className="p-2">{row.date}</td>
                <td className="p-2">{row.countryRegion}</td>
                <td className="p-2">{row.whoRegion}</td>
                <td className="p-2">{row.confirmed}</td>
                <td className="p-2">{row.deaths}</td>
                <td className="p-2">{row.recovered}</td>
                <td className="p-2">{row.active}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🔹 Pagination */}
      <Pagination
        currentPage={currentPage}
        totalCount={filtered.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
      />

      {/* 🔹 Chart */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Cases Overview</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={currentPageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="countryRegion" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="confirmed" fill="#8884d8" />
            <Bar dataKey="deaths" fill="#ff4d4d" />
            <Bar dataKey="recovered" fill="#4caf50" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
