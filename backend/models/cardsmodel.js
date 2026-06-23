// models/cardsModel.js


export function expectedCards(

homeCards,

awayCards,

refCards

){


const expected=

(

homeCards

+

awayCards

+

refCards

)

/

3;



return{

expected,

over35:

expected>3.5,

over45:

expected>4.5,

over55:

expected>5.5

}

}