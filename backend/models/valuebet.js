function fairOdd(probability) {

    if (

        probability <= 0 ||

        probability >= 1

    ) {

        return null;

    }

    return 1 / probability;

}


function edge(bookOdd, probability) {

    const expectedValue =

        (bookOdd * probability) - 1;

    return expectedValue;

}


function valueBet(bookOdd, probability) {

    const fair = fairOdd(probability);

    if (!fair) {

        return {

            fairOdd: null,

            edge: 0,

            isValue: false

        };

    }

    const e = edge(

        bookOdd,

        probability

    );

    return {

        fairOdd: Number(

            fair.toFixed(2)

        ),

        edge: Number(

            (e * 100)

            .toFixed(2)

        ),

        isValue: e > 0

    };

}


module.exports = {

    fairOdd,

    edge,

    valueBet

};