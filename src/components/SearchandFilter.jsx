import React from "react";
import SearchBar from "./SearchBar";
import Filter from "./Filter";

const SearchandFilter = ({
  selectedRegion,
  setSelectedRegion,
  searchCountry,
  setSearchCountry,
  darkMode,
}) => {
  return (
    <div
      className={`flex flex-col gap-5 p-5 md:flex-row md:justify-between md:items-center ${
        darkMode ? "bg-gray-950" : "bg-white"
      }`}
    >
      <SearchBar
        searchCountry={searchCountry}
        setSearchCountry={setSearchCountry}
        darkMode={darkMode}
      />

      <Filter
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
        darkMode={darkMode}
      />
    </div>
  );
};

export default SearchandFilter;
