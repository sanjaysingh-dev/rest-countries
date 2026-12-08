import React from "react";

const Header = ({ darkMode, setDarkMode }) => {
  return (
    <div
      className={`w-full mx-auto flex justify-between items-center p-6 shadow-sm ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      }`}
    >
      <span className="font-bold">Where in the world?</span>

      <button
        className="shadow-sm p-3 rounded-md"
        onClick={() => setDarkMode(!darkMode)}
      >
        ☾ Dark Mode
      </button>
    </div>
  );
};

export default Header;
