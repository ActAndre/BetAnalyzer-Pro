const axios = require("axios");

const API_KEY = process.env.ODDS_API_KEY;

async function getOdds() {

    const url =
    "https://api.the-odds-api.com/v4/sports/soccer_fifa_world_cup/odds";

    const response = await axios.get(url, {

        params: {

            apiKey: API_KEY,

            regions: "eu",

            markets: "h2h,totals",

            oddsFormat: "decimal"

        }

    });

    return response.data;
}

module.exports = {
    getOdds
};