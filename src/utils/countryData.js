const API_KEY = import.meta.env.VITE_API_KEY;

const offsets = [0, 100, 200];

const responses = await Promise.all(
  offsets.map((offset) =>
    fetch(
      `https://api.restcountries.com/countries/v5?limit=100&offset=${offset}`,
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
        },
      },
    ).then((res) => res.json()),
  ),
);
const allCountries = responses.flatMap((res) => res.data.objects);

export default allCountries;
