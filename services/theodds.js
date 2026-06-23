import axios from "axios";

const APIKEY = "METTI_LA_TUA_API_KEY";

export async function getOdds(
  sport,
  regions,
  markets
) {

  const url =
    `https://api.the-odds-api.com/v4/sports/${sport}/odds`;

  const response = await axios.get(url, {

    params: {

      apiKey: APIKEY,

      regions,

      markets,

      oddsFormat: "decimal"

    }

  });

  return response.data;

}