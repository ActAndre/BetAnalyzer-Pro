function kelly(probability, odd) {

    const b = odd - 1;

    const p = probability;

    const q = 1 - p;

    const result =

        ((b * p) - q)

        / b;

    return Math.max(

        0,

        result

    );

}


function halfKelly(

    probability,

    odd

) {

    return (

        kelly(

            probability,

            odd

        )

        / 2

    );

}


function quarterKelly(

    probability,

    odd

) {

    return (

        kelly(

            probability,

            odd

        )

        / 4

    );

}


module.exports = {

    kelly,

    halfKelly,

    quarterKelly

};