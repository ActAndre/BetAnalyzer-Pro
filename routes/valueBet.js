
import express from "express";

const router=express.Router();


router.get("/",

(req,res)=>{


const

prob=

Number(req.query.prob);


const

odds=

Number(req.query.odds);



const implied=

1/odds;


const edge=

prob-implied;


const kelly=

((prob*odds)-1)

/

(odds-1);


res.json({

prob,

odds,

implied,

edge,

kelly,

valueBet:

edge>0

})

})


export default router;

