import React from "react";
import Card from "./Card";

const CardContainer = ({ countries, darkMode }) => {
  return (
    <div
      className={`min-h-screen grid grid-cols-1 items-center justify-items-center md:grid-cols-4 gap-6 p-7 ${
        darkMode ? "bg-gray-950" : "bg-white"
      }`}
    >
      {countries.length > 0 ? (
        countries.map((country) => (
          <Card key={country.uuid} data={country} darkMode={darkMode} />
        ))
      ) : (
        <p className="col-span-full text-center text-lg font-medium">
          No countries found!
        </p>
      )}
    </div>
  );
};

export default CardContainer;
