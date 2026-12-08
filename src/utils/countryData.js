const response = await fetch(
  "https://api.restcountries.com/countries/v5?limit=100",
  {
    headers: {
      Authorization: "Bearer rc_live_8d7c546fcb31469790e1660bbe0401b8",
    },
  },
);
const data = await response.json();

export default data;
