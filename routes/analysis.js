const express=require("express");

const router=express.Router();

const {stats}=require("../backend/models/stats");

const {kelly}=require("../backend/models/kelly");

const {valueBet}=require("../backend/models/valuebet");

router.get("/",(req,res)=>{

const prob=0.58;

const odds=2.10;

res.json({

probability:prob,

kelly:kelly(prob,odds),

edge:valueBet(prob,odds),

statsHome:stats(1.8,2),

statsAway:stats(1.2,1)

})

})

module.exports=router;