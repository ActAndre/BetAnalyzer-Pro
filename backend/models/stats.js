function factorial(n) {

    if (n === 0) return 1;

    let result = 1;

    for (let i = 1; i <= n; i++) {

        result *= i;

    }

    return result;

}


function stats(lambda, k) {

    return (

        Math.pow(lambda, k)

        *

        Math.exp(-lambda)

        /

        factorial(k)

    );

}


function matchProbabilities(homeXG, awayXG) {

    let homeWin = 0;

    let draw = 0;

    let awayWin = 0;

    let over25 = 0;

    let under25 = 0;

    let btts = 0;

    let noBtts = 0;

    const scoreMatrix = [];


    for (let h = 0; h <= 8; h++) {

        scoreMatrix[h] = [];

        for (let a = 0; a <= 8; a++) {

            const p =

                stats(homeXG, h)

                *

                stats(awayXG, a);


            scoreMatrix[h][a] = p;


            // 1X2

            if (h > a) homeWin += p;

            else if (h === a) draw += p;

            else awayWin += p;


            // Over Under 2.5

            if ((h + a) >= 3)

                over25 += p;

            else

                under25 += p;


            // BTTS

            if (

                h > 0

                &&

                a > 0

            )

                btts += p;

            else

                noBtts += p;

        }

    }


    return {

        homeWin,

        draw,

        awayWin,

        over25,

        under25,

        btts,

        noBtts,

        scoreMatrix

    };

}
function exactScores(homeXG, awayXG) {

    function factorial(n){

        if(n===0) return 1;

        let r=1;

        for(let i=1;i<=n;i++){

            r*=i;

        }

        return r;

    }


    function stats(lambda, k) {

        return (

            Math.exp(-lambda)

            *

            Math.pow(lambda,k)

        )

        /

        factorial(k);

    }


    let scores=[];


    for(let h=0;h<=5;h++){

        for(let a=0;a<=5;a++){


            const prob=

            stats(homeXG, h)

            *

            stats(awayXG, a);


            scores.push({

                score:

                `${h}-${a}`,

                probability:

                prob

            });

        }

    }


    scores.sort(

        (a,b)=>

        b.probability

        -

        a.probability

    );


    return scores.slice(0,5);

}


module.exports={

matchProbabilities,

exactScores

}