// models/cornerModel.js


export function expectedCorners(

homeFor,

homeAgainst,

awayFor,

awayAgainst

){

const home=

(homeFor

+

awayAgainst)

/2;


const away=

(awayFor

+

homeAgainst)

/2;


const expected=

home+away;


return{

home,

away,

expected

}

}