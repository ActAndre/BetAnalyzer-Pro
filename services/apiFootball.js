```javascript
import axios from "axios";

const KEY="METTI_RAPIDAPI_KEY";

const HOST=

"api-football-v1.p.rapidapi.com";


const headers={

"X-RapidAPI-Key":KEY,

"X-RapidAPI-Host":HOST

};



export async function getTeamStats(

team,

league,

season

){

const response=

await axios.get(

"https://api-football-v1.p.rapidapi.com/v3/teams/statistics",

{

headers,

params:{

team,

league,

season

}

}

)


return response.data

}



export async function getH2H(h2h){

const response=

await axios.get(

"https://api-football-v1.p.rapidapi.com/v3/fixtures/headtohead",

{

headers,

params:{h2h}

}

)


return response.data

}
```
