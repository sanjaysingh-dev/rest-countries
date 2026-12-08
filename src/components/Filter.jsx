import React from "react";

const Filter = ({ selectedRegion, setSelectedRegion, darkMode }) => {
  return (
    <select
      value={selectedRegion}
      onChange={(event) => setSelectedRegion(event.target.value)}
      className={`p-3 m-2 w-50 rounded-md shadow-sm border outline-none ${
        darkMode
          ? "bg-gray-800 text-white border-gray-700"
          : "bg-white text-gray-900 border-gray-200"
      }`}
    >
      <option value="All">All Regions</option>
      <option value="Africa">Africa</option>
      <option value="Americas">Americas</option>
      <option value="Asia">Asia</option>
      <option value="Europe">Europe</option>
      <option value="Oceania">Oceania</option>
    </select>
  );
};

export default Filter;
