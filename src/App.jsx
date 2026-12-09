import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CountryDetails from "./pages/CountryDetails";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <Routes>
      <Route
        path="/"
        element={<Home darkMode={darkMode} setDarkMode={setDarkMode} />}
      />

      <Route
        path="/country/:id"
        element={
          <CountryDetails darkMode={darkMode} setDarkMode={setDarkMode} />
        }
      />
    </Routes>
  );
};

export default App;
