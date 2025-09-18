import React from 'react';
export default function Footer(){
  return (
    <footer className="bg-gray-100 text-gray-700">
      <div className="container mx-auto px-4 py-4 text-center">
        © {new Date().getFullYear()} COVID Dashboard — Data visualisation demo
      </div>
    </footer>
  );
}
