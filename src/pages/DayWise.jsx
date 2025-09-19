import React, { useEffect, useState } from "react";
import {
  fetchDailyWiseAll,
  fetchDailyWiseByDate,
} from "../services/api";
import Pagination from "../components/Pagination";
import BarChartComp from "../components/charts/BarChartComp"; // ✅ assume you already have a BarChartComp

export default function DailyWise() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [date, setDate] = useState("");

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      const res = await fetchDailyWiseAll();
      setData(res.data);
      setFilteredData(res.data);
    } catch (err) {
      console.error("API Error:", err);
    }
  };

  const handleFilter = async () => {
    if (!date) {
      setFilteredData(data);
      return;
    }
    try {
      const res = await fetchDailyWiseByDate(date);
      setFilteredData(res.data);
      setCurrentPage(1);
    } catch (err) {
      console.error("Filter API Error:", err);
      setFilteredData([]); // no results
    }
  };

  // Pagination
  const startIndex = (currentPage - 1) * pageSize;
  const currentData = filteredData.slice(startIndex, startIndex + pageSize);

  // Bar chart data
  const chartData = filteredData.map((row) => ({
    date: row.date,
    "New Cases": row.newCases,
    "New Deaths": row.newDeaths,
    "New Recovered": row.newRecovered,
  }));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Daily Wise Data</h1>

      {/* 🔹 Filter by Date */}
      <div className="flex items-center gap-4 mb-4">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border px-2 py-1"
        />
        <button
          onClick={handleFilter}
          className="px-4 py-1 bg-blue-500 text-white rounded"
        >
          Apply
        </button>
      </div>

      {/* 🔹 Bar Chart */}
      {chartData.length > 0 && (
        <div className="mb-6">
          <BarChartComp data={chartData} xKey="date" />
        </div>
      )}

      {/* 🔹 Data Table */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th>Date</th>
            <th>Confirmed</th>
            <th>Deaths</th>
            <th>Recovered</th>
            <th>Active</th>
            <th>New Cases</th>
            <th>New Deaths</th>
            <th>New Recovered</th>
            <th>No. of Countries</th>
          </tr>
        </thead>
        <tbody>
          {currentData.map((row) => (
            <tr key={row.id} className="border-b">
              <td>{row.date}</td>
              <td>{row.confirmed}</td>
              <td>{row.deaths}</td>
              <td>{row.recovered}</td>
              <td>{row.active}</td>
              <td>{row.newCases}</td>
              <td>{row.newDeaths}</td>
              <td>{row.newRecovered}</td>
              <td>{row.numberOfCountries}</td>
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
