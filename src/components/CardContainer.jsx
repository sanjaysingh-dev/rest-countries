import React from "react";
import Card from "./Card";

const CardContainer = ({ countries, darkMode }) => {
  return (
    <div className="min-h-screen grid grid-cols-1 items-center justify-items-center md:grid-cols-4 gap-6 p-7">
      {countries.map((country) => (
        <Card key={country.uuid} data={country} darkMode={darkMode} />
      ))}
    </div>
  );
};

export default CardContainer;
