
const axios = require("axios");

const API_KEY = process.env.ODDS_API_KEY;

async function getOdds(sport) {

    const url =

        `https://api.the-odds-api.com/v4/sports/${sport}/odds`;


    const response = await axios.get(

        url,

        {

            params: {

                apiKey: process.env.ODDS_API_KEY,

                regions: "eu",

                markets: "h2h",

                oddsFormat: "decimal"

            }

        }

    );

    return response.data;

}



async function getSports() {
    console.log("SPORT:", sport);

    const response = await axios.get(

        "https://api.the-odds-api.com/v4/sports",

        {

            params: {

                apiKey: process.env.ODDS_API_KEY

            }

        }

    );

    return response.data;

}



module.exports = {

    getOdds,

    getSports

};

