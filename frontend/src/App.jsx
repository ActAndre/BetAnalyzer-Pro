import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [matches, setMatches] = useState([]);

  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(null);






  useEffect(() => {

    fetch("https://betanalyzer-pro-production.up.railway.app/api/odds")

      .then(res => res.json())

      .then(data => {

        console.log(data);

        setMatches(data);

      })

      .catch(err => console.log(err));

  }, []);



  const topBets = [...matches]

    .filter(

      m =>

        m.valueBet?.isValue

    )

    .sort(

      (a, b) =>

        parseFloat(

          b.valueBet.edge

        )

        -

        parseFloat(

          a.valueBet.edge

        )

    )

    .slice(0, 3);
  const filteredMatches =

    matches.filter(

      m =>

        m.home_team

          .toLowerCase()

          .includes(

            search

              .toLowerCase()

          )

        ||

        m.away_team

          .toLowerCase()

          .includes(

            search

              .toLowerCase()

          )

    );




  const barContainer = {

    width: "100%",
    maxWidth: "350px",

    height: "10px",

    background: "#1E293B",

    borderRadius: "20px",

    overflow: "hidden",

    marginBottom: "15px"

  };

  const bar = (value, color) => ({

    width: `${parseFloat(value || 0)}%`,

    height: "100%",

    background: color

  });

  const flags = {

    Argentina: "🇦🇷",

    Austria: "🇦🇹",

    France: "🇫🇷",

    Iraq: "🇮🇶",

    Norway: "🇳🇴",

    Senegal: "🇸🇳",

    Brazil: "🇧🇷",

    Germany: "🇩🇪",

    England: "🏴",

    Spain: "🇪🇸",

    Portugal: "🇵🇹",

    Belgium: "🇧🇪",

    Mexico: "🇲🇽",

    UnitedStates: "🇺🇸",

    Japan: "🇯🇵",

    SouthKorea: "🇰🇷"

  };


  return (

    <div className="container">

      <h1 className="title">

        ⚽ BetAnalyzer Pro v6

      </h1>


      <h3 className="subtitle">


        AI Football Predictions

        Stats • Kelly • Value Bets


      </h3>

      <input className="search"

        placeholder="🔍 Cerca squadra..."

        value={search}

        onChange={(e) => setSearch(

          e.target.value

        )}


      />

      <br />



      <h2>

        🔥 TOP VALUE BETS

      </h2>

      <br />


      {

        topBets.length === 0

          ?

          <p>

            Nessuna value bet trovata

          </p>

          :

          topBets.map((m, i) => (

            <div

              key={i}

              style={{

                background: "#111827",
                textAlign: "center",

                display: "flex",

                flexDirection: "column",

                alignItems: "center",

                padding: "20px",

                borderRadius: "20px",

                marginBottom: "15px",

                display: "flex",

                justifyContent: "space-between"

              }}

            >

              <div>

                <b>


                  {flags[m.home_team]}

                  {" "}

                  {m.home_team}

                  <span

                    style={{

                      color: "#64748B",

                      margin: "0 15px"

                    }}

                  >

                    vs

                  </span>

                  {flags[m.away_team]}

                  {" "}

                  {m.away_team}



                </b>

              </div>



              <div

                style={{

                  color: "#22c55e",

                  fontWeight: "bold"

                }}

              >

                +{m.valueBet.edge}%

              </div>

            </div>

          ))

      }



      <br />



      {


        filteredMatches.map((m, index) => (


          <div

            key={index}

            onClick={() =>

              setOpen(

                open === index

                  ?

                  null

                  :

                  index

              )

            }


            style={{

              background: "#111827",

              border:

                m.valueBet?.isValue

                  ?

                  "1px solid #22c55e"

                  :

                  "1px solid #1E293B",

              borderRadius: "20px",

              padding: "25px",

              marginBottom: "25px",

              transition: "0.25s",

              boxShadow:

                m.valueBet?.isValue

                  ?

                  "0 0 20px rgba(34,197,94,.25)"

                  :

                  "0 4px 20px rgba(0,0,0,.3)"

            }}

          >


            <h2

              style={{

                fontSize: "28px",

                marginBottom: "5px"

              }}

            >

              {m.home_team}

              <span

                style={{

                  color: "#64748B",

                  margin: "0 15px"

                }}

              >

                vs

              </span>

              {m.away_team}

            </h2>



            <p

              style={{

                color: "#94A3B8",

                fontSize: "14px",

                marginBottom: "25px"

              }}

            >

              {

                new Date(

                  m.commence_time

                )

                  .toLocaleString()

              }

            </p>
            <p

              style={{

                color: "#94A3B8",

                fontSize: "14px",

                cursor: "pointer",

                marginBottom: "20px"

              }}

            >

              {

                open === index

                  ?

                  "▲ Nascondi dettagli"

                  :

                  "▼ Mostra dettagli"

              }

            </p>



            <h3>Quote</h3>

            <div

              style={{

                display: "flex",

                gap: "15px",
                flexWrap: "wrap",
                justifyContent: "center",

                marginBottom: "25px"

              }}

            >

              <div style={box}>

                1

                <br />

                {m.odds?.home ?? "-"}

              </div>


              <div style={box}>

                X

                <br />

                {m.odds?.draw ?? "-"}

              </div>


              <div style={box}>

                2

                <br />

                {m.odds?.away ?? "-"}

              </div>

            </div>



            <h3>Over / Under 2.5</h3>

            <p>

              Over

              {" "}

              <b>

                {m.odds?.over25}

              </b>

              {" | "}

              Under

              {" "}

              <b>

                {m.odds?.under25}

              </b>

            </p>



            <hr

              style={{

                margin: "25px 0",

                borderColor: "#1E293B"

              }}

            />







            {

              open === index

              &&

              <>


                <h3>xG</h3>
                <br />

                <p>

                  {m.home_team}

                  :

                  {" "}

                  {m.xg?.home}

                  {" | "}

                  {m.away_team}

                  :

                  {" "}

                  {m.xg?.away}

                </p>

                <br />



                <h3>📊 Stats</h3>
                <br />

                <p>

                  1 {m.stats?.homeWin}%

                </p>

                <div style={barContainer}>

                  <div

                    style={

                      bar(

                        m.stats?.homeWin,

                        "#22c55e"

                      )

                    }

                  />

                </div>



                <p>

                  X {m.stats?.draw}%

                </p>

                <div style={barContainer}>

                  <div

                    style={

                      bar(

                        m.stats?.draw,

                        "#f59e0b"

                      )

                    }

                  />

                </div>



                <p>

                  2 {m.stats?.awayWin}%

                </p>

                <div style={barContainer}>

                  <div

                    style={

                      bar(

                        m.stats?.awayWin,

                        "#ef4444"

                      )

                    }

                  />

                </div>





                <p>

                  Over 2.5

                  {" "}

                  {m.stats?.over25}%

                </p>

                <br />

                <p>

                  BTTS

                  {" "}

                  {m.stats?.btts}%

                </p>

                <br />


                <h3>💰 Fair Odds</h3>
                <br />

                <div

                  style={{

                    display: "flex",

                    gap: "15px",

                    marginBottom: "25px"

                  }}

                >

                  <div style={box}>

                    {m.fairOdds?.home}

                  </div>


                  <div style={box}>

                    {m.fairOdds?.draw}

                  </div>


                  <div style={box}>

                    {m.fairOdds?.away}

                  </div>

                </div>



                <div

                  style={{

                    display: "flex",

                    gap: "20px",

                    marginBottom: "25px"

                  }}

                >







                  <div

                    style={{

                      display: "flex",

                      gap: "20px",

                      marginBottom: "25px"

                    }}

                  >

                    <div

                      style={{

                        background:

                          m.valueBet?.isValue

                            ?

                            "#14532d"

                            :

                            "#1E293B",

                        padding: "20px",

                        borderRadius: "15px",

                        width: "140px",

                        textAlign: "center"

                      }}

                    >

                      <h3>

                        🔥 Edge

                      </h3>

                      <h2>

                        {m.valueBet?.edge}%

                      </h2>

                    </div>



                    <div

                      style={{

                        background: "#1E293B",

                        padding: "20px",

                        borderRadius: "15px",

                        width: "140px",

                        textAlign: "center"

                      }}

                    >

                      <h3>

                        💰 Kelly

                      </h3>

                      <h2>

                        {m.kelly}%

                      </h2>

                    </div>
                    <div

                      style={{

                        background:

                          m.confidence >= 75

                            ?

                            "#14532d"

                            :

                            m.confidence >= 50

                              ?

                              "#92400e"

                              :

                              "#7f1d1d",

                        padding: "20px",

                        borderRadius: "15px",

                        width: "160px",

                        textAlign: "center"

                      }}

                    >

                      <h3>

                        🧠 Confidence

                      </h3>

                      <h1>

                        {m.confidence}/100

                      </h1>

                      <p>

                        {

                          m.confidence >= 75

                            ?

                            "STRONG BET"

                            :

                            m.confidence >= 50

                              ?

                              "MEDIUM"

                              :

                              "AVOID"

                        }

                      </p>

                    </div>

                  </div>





                </div>

              </>
            }









            <h3>

              🔥 Risultati esatti

            </h3>

            <br />


            <div

              style={{

                display: "flex",

                gap: "10px",
                justifyContent: "center",

                flexWrap: "wrap"

              }}

            >

              {

                m.exactScores?.map(

                  (s, i) => (

                    <div

                      key={i}

                      style={{
                        textAlign: "center",

                        alignItems: "center",

                        background: "#1E293B",

                        padding: "15px",

                        borderRadius: "15px",

                        width: "90px",

                        textAlign: "center"

                      }}

                    >

                      <div

                        style={{

                          fontSize: "22px",

                          fontWeight: "bold"

                        }}

                      >

                        {s.score}

                      </div>


                      <div

                        style={{

                          color: "#22C55E",

                          fontWeight: "bold"

                        }}

                      >

                        {

                          (

                            s.probability

                            *

                            100

                          )

                            .toFixed(2)

                        }%

                      </div>

                    </div>

                  )

                )

              }

            </div>

          </div>

        ))

      }

    </div>

  );

}



const box = {

  background: "#1E293B",

  padding: "15px",

  borderRadius: "15px",

  width: "70px",

  minWidth: "70px",

  textAlign: "center",

  fontSize: "clamp(18px,4vw,28px)"

};


export default App;

