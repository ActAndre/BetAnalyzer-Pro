function ProbabilityBar({

  label,

  value

}) {

  const percent =

    parseFloat(

      value.replace("%","")

    );


  return (

    <div

      style={{

        marginBottom:"12px"

      }}

    >

      <div

        style={{

          display:"flex",

          justifyContent:"space-between",

          marginBottom:"5px"

        }}

      >

        <span>

          {label}

        </span>

        <span>

          {value}

        </span>

      </div>


      <div

        style={{

          background:"#1E293B",

          height:"10px",

          borderRadius:"20px",

          overflow:"hidden"

        }}

      >

        <div

          style={{

            width:

            percent+"%",

            height:"100%",

            background:"#00C853",

            borderRadius:"20px"

          }}

        />

      </div>

    </div>

  );

}


export default ProbabilityBar;