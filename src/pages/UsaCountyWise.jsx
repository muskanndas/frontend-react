import React from 'react';
import Table from '../components/Table';
// import BarChartComp from '../components/charts/BarChartComp';

export default function UsaCountyWise() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-yellow-500">USA County Wise Covid Data</h1>
      <p className="mb-2">Focus on Covid stats for USA counties.</p>
      {/* <BarChartComp /> */}
      <Table />
    </div>
  );
}
