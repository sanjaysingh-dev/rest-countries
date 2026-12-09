const offsets = [0, 100, 200];

const responses = await Promise.all(
  offsets.map((offset) =>
    fetch(
      `https://api.restcountries.com/countries/v5?limit=100&offset=${offset}`,
      {
        headers: {
          Authorization: "Bearer rc_live_8d7c546fcb31469790e1660bbe0401b8",
        },
      },
    ).then((res) => res.json()),
  ),
);
const allCountries = responses.flatMap((res) => res.data.objects);

export default allCountries;
