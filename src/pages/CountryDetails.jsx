import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import data from "../utils/countryData";
import Header from "../components/Header";

const CountryDetails = ({ darkMode, setDarkMode }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const country = data.data.objects.find((item) => item.uuid === id);

  if (!country) {
    return (
      <>
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />

        <div
          className={`min-h-screen flex items-center justify-center ${
            darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
          }`}
        >
          <h1 className="text-2xl font-bold">Country not found!</h1>
        </div>
      </>
    );
  }

  const nativeNames = Object.values(country.names?.native || {});

  const nativeName =
    nativeNames[0]?.common || nativeNames[0]?.official || "N/A";

  const currencies =
    country.currencies
      ?.map((currency) => currency.name)
      .filter(Boolean)
      .join(", ") || "N/A";

  const languages =
    country.languages
      ?.map((language) => language.name)
      .filter(Boolean)
      .join(", ") || "N/A";

  const topLevelDomains = country.tlds?.join(", ") || "N/A";

  const borderCountries =
    country.borders
      ?.map((borderCode) =>
        data.data.objects.find((item) => item.codes?.alpha_3 === borderCode),
      )
      .filter(Boolean) || [];

  return (
    <>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      <div
        className={`min-h-screen px-6 py-8 ${
          darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => navigate("/")}
            className={`shadow-md px-6 py-2 rounded-md flex items-center gap-2 cursor-pointer  ${
              darkMode
                ? "bg-gray-800 text-white hover:bg-gray-700"
                : "bg-white text-gray-900 hover:bg-gray-100"
            }`}
          >
            ← Back
          </button>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={country.flag?.url_svg}
                alt={`${country.names?.common} flag`}
                className="w-full h-64 md:h-80 object-cover shadow-sm"
              />
            </div>

            <div>
              <h1 className="text-2xl font-bold mb-8">
                {country.names?.common}
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3 text-sm">
                  <p>
                    <strong>Native Name:</strong> {nativeName}
                  </p>

                  <p>
                    <strong>Population:</strong>{" "}
                    {country.population?.toLocaleString("en-IN") || "N/A"}
                  </p>

                  <p>
                    <strong>Region:</strong> {country.region || "N/A"}
                  </p>

                  <p>
                    <strong>Sub Region:</strong> {country.subregion || "N/A"}
                  </p>

                  <p>
                    <strong>Capital:</strong>{" "}
                    {country.capitals?.[0]?.name || "N/A"}
                  </p>
                </div>

                <div className="space-y-3 text-sm">
                  <p>
                    <strong>Top Level Domain:</strong> {topLevelDomains}
                  </p>

                  <p>
                    <strong>Currencies:</strong> {currencies}
                  </p>

                  <p>
                    <strong>Languages:</strong> {languages}
                  </p>
                </div>
              </div>

              <div className="mt-12">
                <h2 className="font-semibold mb-4">Border Countries:</h2>

                <div className="flex flex-wrap gap-3">
                  {borderCountries.length > 0 ? (
                    borderCountries.map((borderCountry) => (
                      <button
                        key={borderCountry.uuid}
                        onClick={() =>
                          navigate(`/country/${borderCountry.uuid}`)
                        }
                        className={`shadow-sm px-5 py-2 rounded-sm text-sm cursor-pointer ${
                          darkMode
                            ? "bg-gray-800 text-white hover:bg-gray-700"
                            : "bg-white text-gray-900 hover:bg-gray-100"
                        }`}
                      >
                        {borderCountry.names.common}
                      </button>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">
                      No bordering countries
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CountryDetails;
