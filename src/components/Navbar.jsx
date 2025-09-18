import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(){
  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-sky-500 text-white">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold">COVID Dashboard</Link>
        <div className="space-x-4 text-sm hidden md:block">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/country-wise" className="hover:underline">Country-wise</Link>
          <Link to="/covid-clean" className="hover:underline">Clean Complete</Link>
          <Link to="/day-wise" className="hover:underline">Day-wise</Link>
          <Link to="/full-grouped" className="hover:underline">Full Grouped</Link>
          <Link to="/usa-county" className="hover:underline">USA County</Link>
          <Link to="/worldometer" className="hover:underline">Worldometer</Link>
        </div>
      </div>
    </nav>
  );
}
