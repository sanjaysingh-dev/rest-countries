import React from "react";
import { useNavigate } from "react-router-dom";

const Card = ({ data, darkMode }) => {
  const navigate = useNavigate();

  return (
    <div
      className={`w-full max-w-[264px] overflow-hidden shadow-sm rounded-md ${
        darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"
      }  cursor-pointer`}
      onClick={() => navigate("/country/" + data.uuid)}
    >
      <div
        className={`w-full h-40 ${darkMode ? "bg-gray-700" : "bg-gray-100"}`}
      >
        {data.flag?.url_svg ? (
          <img
            src={data.flag.url_svg}
            alt={data.names?.common || "Country flag"}
            className="w-full h-full object-cover"
          />
        ) : (
          <p className="flex items-center justify-center h-full">
            Flag unavailable
          </p>
        )}
      </div>

      <div className="p-6 min-h-[176px]">
        <h2 className="text-lg font-bold mb-4">
          {data.names?.common || "Unknown Country"}
        </h2>

        <div
          className={`space-y-1 text-sm ${
            darkMode ? "text-gray-200" : "text-gray-800"
          }`}
        >
          <p>
            <span className="font-medium">Population:</span>
            {data.population?.toLocaleString("en-IN") || "N/A"}
          </p>

          <p>
            <span className="font-medium">Region:</span> {data.region || "N/A"}
          </p>

          <p>
            <span className="font-medium">Capital:</span>{" "}
            {data.capitals?.[0]?.name || "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Card;
