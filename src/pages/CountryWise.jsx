// src/pages/CountryWise.jsx
import React, { useEffect, useState } from "react";
import { fetchAllData } from "../services/api";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export default function CountryWise() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await fetchAllData();
      setData(res.data);
      setFiltered(res.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  // Search filter
  useEffect(() => {
    if (!search) {
      setFiltered(data);
    } else {
      setFiltered(
        data.filter((row) =>
          row.countryRegion.toLowerCase().includes(search.toLowerCase())
        )
      );
      setPage(1);
    }
  }, [search, data]);

  // Pagination
  const startIndex = (page - 1) * rowsPerPage;
  const paginated = filtered.slice(startIndex, startIndex + rowsPerPage);
  const totalPages = Math.ceil(filtered.length / rowsPerPage);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Country-wise COVID Data</h2>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search by country..."
        className="border px-3 py-2 mb-4 rounded w-full md:w-1/3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Chart */}
      <div className="mb-6">
        <h3 className="text-lg font-medium mb-2">Top 10 Countries by Confirmed Cases</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={[...data]
              .sort((a, b) => b.confirmed - a.confirmed)
              .slice(0, 10)}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="countryRegion" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="confirmed" fill="#1E40AF" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Table */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow rounded">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-4 py-2">Country</th>
                <th className="px-4 py-2">Confirmed</th>
                <th className="px-4 py-2">Deaths</th>
                <th className="px-4 py-2">Recovered</th>
                <th className="px-4 py-2">Active</th>
                <th className="px-4 py-2">New Cases</th>
                <th className="px-4 py-2">New Deaths</th>
                <th className="px-4 py-2">New Recovered</th>
                <th className="px-4 py-2">Deaths/100 Cases</th>
                <th className="px-4 py-2">Recovered/100 Cases</th>
                <th className="px-4 py-2">Deaths/100 Recovered</th>
                <th className="px-4 py-2">Confirmed Last Week</th>
                <th className="px-4 py-2">1 Week Change</th>
                <th className="px-4 py-2">1 Week % Increase</th>
                <th className="px-4 py-2">WHO Region</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((row, idx) => (
                <tr key={idx} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{row.countryRegion}</td>
                  <td className="px-4 py-2">{row.confirmed}</td>
                  <td className="px-4 py-2">{row.deaths}</td>
                  <td className="px-4 py-2">{row.recovered}</td>
                  <td className="px-4 py-2">{row.active}</td>
                  <td className="px-4 py-2">{row.newCases}</td>
                  <td className="px-4 py-2">{row.newDeaths}</td>
                  <td className="px-4 py-2">{row.newRecovered}</td>
                  <td className="px-4 py-2">{row.deathsPer100Cases}</td>
                  <td className="px-4 py-2">{row.recoveredPer100Cases}</td>
                  <td className="px-4 py-2">{row.deathsPer100Recovered}</td>
                  <td className="px-4 py-2">{row.confirmedLastWeek}</td>
                  <td className="px-4 py-2">{row.oneWeekChange}</td>
                  <td className="px-4 py-2">{row.oneWeekPercentIncrease}</td>
                  <td className="px-4 py-2">{row.whoRegion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <button
          className="px-3 py-1 bg-gray-200 rounded"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          className="px-3 py-1 bg-gray-200 rounded"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        >
          Next
        </button>
      </div>
    </div>
  );
}
