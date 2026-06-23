```javascript
import express from "express";

import {

getTeamStats,

getH2H

}

from "../services/apiFootball.js";


const router=express.Router();


router.get("/team",async(req,res)=>{

try{

const {

team,

league,

season

}=req.query;


const data=

await getTeamStats(

team,

league,

season

);


res.json(data)

}

catch(err){

res.status(500).json({

error:err.message

})

}

})



router.get("/h2h",

async(req,res)=>{


try{

const {

h2h

}=req.query;


const data=

await getH2H(h2h);


res.json(data)

}

catch(err){

res.status(500).json({

error:err.message

})

}

})


export default router;
```
