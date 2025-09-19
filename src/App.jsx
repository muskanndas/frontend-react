import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import CountryWise from './pages/CountryWise';
import CovidCleanComplete from './pages/CovidCleanComplete';
import DayWise from './pages/DayWise';
import FullGrouped from './pages/FullGrouped';
import UsaCountyWise from './pages/UsaCountyWise';
import Worldometer from './pages/Worldometer';

// import TestApi from "./pages/TestApi";

// function App() {
//   return <TestApi />;
// }

// export default App;


export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/country-wise" element={<CountryWise />} />
          <Route path="/covid-clean" element={<CovidCleanComplete />} />
          <Route path="/day-wise" element={<DayWise />} />
          <Route path="/full-grouped" element={<FullGrouped />} />
          <Route path="/usa-county" element={<UsaCountyWise />} />
          <Route path="/worldometer" element={<Worldometer />} />
        </Routes>
      </main> 
      <Footer />
    </div>
 );
}

// HOME KA CODE