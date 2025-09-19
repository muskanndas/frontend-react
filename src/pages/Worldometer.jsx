import React from 'react';
import Table from '../components/Table';
import LineChartComp from '../components/charts/LineChartComp';

export default function Worldometer() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-purple-500">World Covid Stats (Worldometer)</h1>
      <p className="mb-2">Global Covid data with charts and tables.</p>
      <LineChartComp />
      <Table />
    </div>
  );
}
