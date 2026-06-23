function estimateXG(homeOdd, drawOdd, awayOdd) {

  const pHome = 1 / homeOdd;
  const pDraw = 1 / drawOdd;
  const pAway = 1 / awayOdd;

  const total = pHome + pDraw + pAway;

  const homeProb = pHome / total;
  const awayProb = pAway / total;

  // stima semplice ma realistica

  const homeXG =

    0.6 +

    homeProb * 2.4 +

    (awayProb * -0.3);


  const awayXG =

    0.4 +

    awayProb * 2 +

    (homeProb * -0.2);


  return {

    home:

      Math.max(

        0.3,

        Number(homeXG.toFixed(2))

      ),

    away:

      Math.max(

        0.3,

        Number(awayXG.toFixed(2))

      )

  };

}

module.exports = {

  estimateXG

};