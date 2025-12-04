"use strict";
// data
// inital amount
// annaual contribution
//excepted return
//duration
Object.defineProperty(exports, "__esModule", { value: true });
function calculateInvestment(data) {
    const { intialiAmount, annaualCont, exceptedReturn, duration } = data;
    if (intialiAmount < 0) {
        return 'inital investment amount must be at least zero';
    }
    if (duration <= 0) {
        return 'No valid amount of years provided';
    }
    if (exceptedReturn < 0) {
        return 'Excepted return must be at least zero';
    }
    let total = intialiAmount;
    let totalCont = 0;
    let totalInterstedEar = 0;
    const annaualResults = [];
    for (let i = 0; i < duration; i++) {
        total = total * (1 + exceptedReturn);
        totalInterstedEar = total - totalCont - intialiAmount;
        totalCont = totalCont + annaualCont;
        total = total + annaualCont;
        annaualResults.push({
            year: `year ${i + 1}`,
            totalAmount: total,
            totalCont: totalCont,
            totalInterstedEar: totalInterstedEar,
        });
    }
    return annaualResults;
}
function printResult(results) {
    console.log(results);
    if (typeof results === 'string') {
        console.log(results);
        return;
    }
    for (const yearEndResults of results) {
        console.log(yearEndResults.year);
        console.log(yearEndResults.totalAmount);
        console.log(yearEndResults.totalCont);
        console.log(yearEndResults.totalInterstedEar);
    }
}
const inverstmentData = {
    intialiAmount: 5000,
    annaualCont: 5000,
    exceptedReturn: 0.08,
    duration: 10
};
const results = calculateInvestment(inverstmentData);
printResult(results);
//# sourceMappingURL=calculator.js.map