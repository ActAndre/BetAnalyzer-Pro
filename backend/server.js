const express = require("express");
const cors = require("cors");
require("dotenv").config();

const axios = require("axios");

const { getOdds } = require("./services/odds");

const {

    matchProbabilities,

    exactScores

}

    =

    require("./models/stats");

const { edge } = require("./models/valuebet");

const { kelly } = require("./models/kelly");


const app = express();

app.use(cors());

app.use(express.json());



app.get("/", (req, res) => {

    res.json({

        name: "BetAnalyzer Pro v5",

        status: "online"

    });

});



app.get("/api/sports", async (req, res) => {

    try {

        const response = await axios.get(

            "https://api.the-odds-api.com/v4/sports",

            {

                params: {

                    apiKey:

                        process.env

                            .ODDS_API_KEY

                }

            }

        );

        res.json(

            response.data

        );

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            error:

                err.message

        });

    }

});



app.get("/api/odds", async (req, res) => {

    try {

        const matches = await getOdds(
            "soccer_fifa_world_cup"
        ); console.log(matches.length);



        const enriched =

            matches.map((m) => {

                const h2h =

                    m.bookmakers?.[0]

                        ?.markets

                        ?.find(

                            x => x.key === "h2h"

                        );



                const totals =

                    m.bookmakers?.[0]

                        ?.markets

                        ?.find(

                            x => x.key === "totals"

                        );



                const homeOdd =

                    h2h?.outcomes

                        ?.find(

                            x => x.name === m.home_team

                        )?.price || null;



                const drawOdd =

                    h2h?.outcomes

                        ?.find(

                            x => x.name === "Draw"

                        )?.price || null;



                const awayOdd =

                    h2h?.outcomes

                        ?.find(

                            x => x.name === m.away_team

                        )?.price || null;



                const over25 =

                    totals?.outcomes

                        ?.find(

                            x => x.name === "Over"

                        )?.price || null;



                const under25 =

                    totals?.outcomes

                        ?.find(

                            x => x.name === "Under"

                        )?.price || null;



                let homeXG = null;

                let awayXG = null;

                let stats = null;

                let fairOdds = null;

                let valueBet = null;

                let kellyStake = null;

                let scores = [];

                let confidence = null;



                if (

                    homeOdd != null

                    &&

                    drawOdd != null

                    &&

                    awayOdd != null

                ) {



                    homeXG =

                        +(

                            1 / homeOdd

                            * 3

                        )

                            .toFixed(2);



                    awayXG =

                        +(

                            1 / awayOdd

                            * 3

                        )

                            .toFixed(2);



                    const p =

                        matchProbabilities(

                            homeXG,

                            awayXG

                        );



                    scores =

                        exactScores(

                            homeXG,

                            awayXG

                        );



                    stats = {

                        homeWin:

                            (

                                p.homeWin

                                * 100

                            )

                                .toFixed(1),



                        draw:

                            (

                                p.draw

                                * 100

                            )

                                .toFixed(1),



                        awayWin:

                            (

                                p.awayWin

                                * 100

                            )

                                .toFixed(1),



                        over25:

                            (

                                p.over25

                                * 100

                            )

                                .toFixed(1),



                        btts:

                            (

                                p.btts

                                * 100

                            )

                                .toFixed(1)

                    };



                    fairOdds = {

                        home:

                            (

                                1 /

                                p.homeWin

                            )

                                .toFixed(2),



                        draw:

                            (

                                1 /

                                p.draw

                            )

                                .toFixed(2),



                        away:

                            (

                                1 /

                                p.awayWin

                            )

                                .toFixed(2)

                    };



                    const edgeValue =

                        edge(

                            homeOdd,

                            p.homeWin

                        );



                    valueBet = {

                        edge:

                            edgeValue

                                .toFixed(2),

                        isValue:

                            edgeValue > 3


                    };







                    kellyStake = (

                        kelly(

                            p.homeWin,

                            homeOdd

                        )

                        * 100

                    )

                        .toFixed(1);



                    confidence = Math.min(

                        100,

                        Math.round(

                            parseFloat(stats.homeWin)

                            +

                            parseFloat(kellyStake) / 2

                        )

                    ).toString();

                }



                return {

                    ...m,



                    odds: {

                        home: homeOdd,

                        draw: drawOdd,

                        away: awayOdd,

                        over25,

                        under25

                    },



                    xg: {

                        home: homeXG,

                        away: awayXG

                    },



                    stats,



                    exactScores: scores,



                    fairOdds,



                    valueBet,



                    kelly: kellyStake,



                    confidence

                };



            });   // chiude il map



        res.json(enriched);



    }

    catch (err) {

        console.log(err);



        res.status(500).json({

            error: err.message

        });

    }

});


app.listen(3000, () => {

    console.log("================================");

    console.log("BetAnalyzer Pro v5");

    console.log("Server online");

    console.log("http://localhost:3000");

    console.log("================================");

});

