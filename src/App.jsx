import React, { useState } from "react";
import Header from "./components/Header";
import CardContainer from "./components/CardContainer";
import SearchandFilter from "./components/SearchandFilter";
import data from "./utils/countryData";

const App = () => {
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [searchCountry, setSearchCountry] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const countries = data.data.objects;

  const filteredCountries = countries.filter((country) => {
    const matchesRegion =
      selectedRegion === "All" || country.region === selectedRegion;

    const matchesSearch = country.names.common
      .toLowerCase()
      .includes(searchCountry.toLowerCase());

    return matchesRegion && matchesSearch;
  });

  return (
    <div
      className={`${
        darkMode ? "bg-gray-950 text-white" : "bg-white text-gray-900"
      }`}
    >
      {" "}
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <SearchandFilter
        searchCountry={searchCountry}
        setSearchCountry={setSearchCountry}
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
        darkMode={darkMode}
      />
      <CardContainer countries={filteredCountries} darkMode={darkMode} />
    </div>
  );
};

export default App;
