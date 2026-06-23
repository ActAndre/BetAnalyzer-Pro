```javascript
import express from "express";

const router=express.Router();


router.get("/xg",

async(req,res)=>{

const {

team

}=req.query;


res.json({

team,

xG:null,

xGA:null,

xPTS:null,

source:"Understat"

})

})


export default router;
```
