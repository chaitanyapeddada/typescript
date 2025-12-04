// data
// inital amount
// annaual contribution
//excepted return
//duration
function calculateInvestment(data) {
    var intialiAmount = data.intialiAmount, annaualCont = data.annaualCont, exceptedReturn = data.exceptedReturn, duration = data.duration;
    if (intialiAmount < 0) {
        return 'inital investment amount must be at least zero';
    }
    if (duration <= 0) {
        return 'No valid amount of years provided';
    }
    if (exceptedReturn < 0) {
        return 'Excepted return must be at least zero';
    }
    var total = intialiAmount;
    var totalCont = 0;
    var totalInterstedEar = 0;
    var annaualResults = [];
    for (var i = 0; i < duration; i++) {
        total = total * (1 + exceptedReturn);
        totalInterstedEar = total - totalCont - intialiAmount;
        totalCont = totalCont + annaualCont;
        total = total + annaualCont;
        annaualResults.push({
            year: "year ".concat(i + 1),
            totalAmount: total,
            totalCont: totalCont,
            totalInterstedEar: totalInterstedEar,
        });
    }
    return annaualResults;
}
function printResult(results) {
    if (typeof results === 'string') {
        return;
    }
    for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
        var yearEndResults = results_1[_i];
        console.log('year', yearEndResults.year);
        console.log('total', yearEndResults.totalAmount);
        console.log('total', yearEndResults.totalCont);
        console.log('check', yearEndResults.totalInterstedEar);
    }
}
var inverstmentData = {
    intialiAmount: 5000,
    annaualCont: 5000,
    exceptedReturn: 0.08,
    duration: 2
};
var results = calculateInvestment(inverstmentData);
printResult(results);
