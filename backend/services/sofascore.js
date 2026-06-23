const axios = require("axios");

async function getTeamStats(teamId){

  try{

    const response = await axios.get(

      `https://api.sofascore.com/api/v1/team/${teamId}/statistics/overall`

    );

    return response.data;

  }

  catch(err){

    console.log(err.message);

    return null;

  }

}

module.exports={

  getTeamStats

};