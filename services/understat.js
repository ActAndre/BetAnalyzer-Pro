const axios = require("axios");
const cheerio = require("cheerio");

async function getTeamXG(team){

    const url="https://understat.com/team/"+team+"/2025";

    const response=await axios.get(url);

    return {

        team,

        xg:"da parsare",

        xga:"da parsare"

    }

}

module.exports={

    getTeamXG

}