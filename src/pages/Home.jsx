import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-red-600">Covid Dashboard</h1>
      <p className="mb-4">Welcome! Navigate through different sections to view Covid data.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link
          to="/country-wise"
          className="p-4 bg-blue-100 rounded-lg shadow hover:bg-blue-200 transition"
        >
          <h2 className="text-xl font-semibold mb-2">Country Wise Stats</h2>
          <p>View Covid data for all countries.</p>
        </Link>

        <Link
          to="/covid-clean"
          className="p-4 bg-green-100 rounded-lg shadow hover:bg-green-200 transition"
        >
          <h2 className="text-xl font-semibold mb-2">Covid Clean Data</h2>
          <p>View cleaned and processed Covid data.</p>
        </Link>

        <Link
          to="/day-wise"
          className="p-4 bg-yellow-100 rounded-lg shadow hover:bg-yellow-200 transition"
        >
          <h2 className="text-xl font-semibold mb-2">Day Wise Stats</h2>
          <p>Check daily Covid cases and trends.</p>
        </Link>

        <Link
          to="/full-grouped"
          className="p-4 bg-purple-100 rounded-lg shadow hover:bg-purple-200 transition"
        >
          <h2 className="text-xl font-semibold mb-2">Full Grouped Data</h2>
          <p>See all countries’ Covid stats in a grouped view.</p>
        </Link>

        <Link
          to="/usa-county"
          className="p-4 bg-orange-100 rounded-lg shadow hover:bg-orange-200 transition"
        >
          <h2 className="text-xl font-semibold mb-2">USA County Wise</h2>
          <p>Focus on Covid data by US counties.</p>
        </Link>

        <Link
          to="/worldometer"
          className="p-4 bg-pink-100 rounded-lg shadow hover:bg-pink-200 transition"
        >
          <h2 className="text-xl font-semibold mb-2">Worldometer</h2>
          <p>Global Covid data and charts.</p>
        </Link>
      </div>
    </div>
  );
}