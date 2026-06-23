import ProbabilityBar from "./ProbabilityBar";

function MatchCard({

match,

analysis

}){


const outcomes=

match.bookmakers?.[0]

?.markets?.find(

mk=>mk.key==="h2h"

)?.outcomes;


const totals=

match.bookmakers?.[0]

?.markets?.find(

mk=>mk.key==="totals"

)?.outcomes;



const homeOdd=

outcomes?.find(

o=>o.name===

match.home_team

)?.price;


const drawOdd=

outcomes?.find(

o=>o.name==="Draw"

)?.price;


const awayOdd=

outcomes?.find(

o=>o.name===

match.away_team

)?.price;



const over25=

totals?.find(

o=>o.name==="Over"

)?.price;



const under25=

totals?.find(

o=>o.name==="Under"

)?.price;



return(

<div

style={{

background:"#0F172A",

borderRadius:"20px",

padding:"25px",

marginBottom:"25px",

boxShadow:

"0 0 20px rgba(0,0,0,0.3)"

}}

>


<div

style={{

display:"flex",

justifyContent:"space-between",

alignItems:"center"

}}

>

<h2>

{match.home_team}

</h2>


<h2>

vs

</h2>


<h2>

{match.away_team}

</h2>

</div>


<p

style={{

color:"#94A3B8"

}}

>

{

new Date(

match.commence_time

)

.toLocaleString()

}

</p>


<br/>


<div

style={{

display:"flex",

gap:"15px"

}}

>

<button style={oddBtn}>

1

<br/>

{homeOdd}

</button>


<button style={oddBtn}>

X

<br/>

{drawOdd}

</button>


<button style={oddBtn}>

2

<br/>

{awayOdd}

</button>


</div>


<br/>


<p>

Over 2.5

{" "}

<b>

{over25}

</b>

{"   |   "}

Under 2.5

{" "}

<b>

{under25}

</b>

</p>



{

analysis &&

<>


<hr

style={{

margin:"25px 0",

borderColor:"#1E293B"

}}

/>


<h3>

Probabilità

</h3>


<ProbabilityBar

label="Casa"

value={

analysis

.probabilities

.homeWin

}

/>


<ProbabilityBar

label="Pareggio"

value={

analysis

.probabilities

.draw

}

/>


<ProbabilityBar

label="Ospite"

value={

analysis

.probabilities

.awayWin

}

/>


<br/>


<h3>

Over 2.5

</h3>

<p>

{

analysis

.probabilities

.over25

}

</p>


<h3>

BTTS

</h3>

<p>

{

analysis

.probabilities

.btts

}

</p>


<br/>


<h3>

Fair Odds

</h3>

<p>

1 →

{

analysis

.fairOdds

.home

}

{" | "}

X →

{

analysis

.fairOdds

.draw

}

{" | "}

2 →

{

analysis

.fairOdds

.away

}

</p>


<br/>


<div

style={{

padding:"15px",

borderRadius:"15px",

background:

analysis

.valueBet

.isValue

?

"#064E3B"

:

"#7F1D1D"

}}

>

<h3>

{

analysis

.valueBet

.isValue

?

"🟢 VALUE BET"

:

"🔴 NO VALUE"

}

</h3>


<p>

Edge

{" "}

{

analysis

.valueBet

.edge

}

%

</p>

</div>


<br/>


<h3>

Kelly

</h3>


<div

style={{

background:"#1E293B",

height:"12px",

borderRadius:"20px",

overflow:"hidden"

}}

>

<div

style={{

width:

analysis

.kelly,

height:"100%",

background:"#00C853"

}}

>

</div>

</div>


<p>

{

analysis

.kelly

}

</p>


</>

}


</div>

)

}



const oddBtn={

background:"#1E293B",

color:"white",

border:"none",

padding:"18px",

borderRadius:"15px",

fontSize:"20px",

fontWeight:"bold",

cursor:"pointer",

minWidth:"90px"

};


export default MatchCard;