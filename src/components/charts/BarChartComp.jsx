import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

export default function BarChartComp({ data, xKey }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="New Cases" fill="#8884d8" />
        <Bar dataKey="New Deaths" fill="#ff4d4f" />
        <Bar dataKey="New Recovered" fill="#82ca9d" />
      </BarChart>
    </ResponsiveContainer>
  );
}
