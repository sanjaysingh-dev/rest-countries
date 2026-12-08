import React from "react";

const SearchBar = ({ searchCountry, setSearchCountry, darkMode }) => {
  return (
    <div className="text-center">
      <input
        type="text"
        value={searchCountry}
        onChange={(event) => setSearchCountry(event.target.value)}
        placeholder="🔍︎ Search for a country..."
        className={`w-80 m-5 p-3 text-center rounded-md shadow-sm border outline-none ${
          darkMode
            ? "bg-gray-800 text-white border-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
            : "bg-white text-gray-900 border-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-blue-500"
        }`}
      />
    </div>
  );
};

export default SearchBar;
