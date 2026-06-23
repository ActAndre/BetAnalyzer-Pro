const axios = require("axios");

const API_KEY = process.env.RAPID_API_KEY;

async function getMatches(date = null) {

    const today =
        date ||
        new Date().toISOString().split("T")[0];

    const response = await axios.get(

        "https://api-football-v1.p.rapidapi.com/v3/fixtures",

        {

            params: {

                date: today

            },

            headers: {

                "X-RapidAPI-Key": API_KEY,

                "X-RapidAPI-Host":
                    "api-football-v1.p.rapidapi.com"

            }

        }

    );

    return response.data.response;

}

module.exports = {

    getMatches

};