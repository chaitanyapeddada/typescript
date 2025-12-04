// data
// inital amount
// annaual contribution
//excepted return
//duration

type InvestmentData = {
    intialiAmount: number;
    annaualCont: number;
    exceptedReturn: number;
    duration: number;
}

type InvestmentResult = {
    year: string;
    totalAmount: number;
    totalCont: number;
    totalInterstedEar: number;
}

type CalculationResult = InvestmentResult[] | string

function calculateInvestment(data: InvestmentData): CalculationResult {
    const { intialiAmount, annaualCont, exceptedReturn, duration } = data;

    if (intialiAmount < 0) {
        return 'inital investment amount must be at least zero'
    }

    if (duration <= 0) {
        return 'No valid amount of years provided'
    }

    if (exceptedReturn < 0) {
        return 'Excepted return must be at least zero'
    }

    let total = intialiAmount;
    let totalCont = 0;
    let totalInterstedEar = 0;

    const annaualResults: InvestmentResult[] = [];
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
        })
    }

    return annaualResults;

}

function printResult(results: CalculationResult): void {
    if(typeof results === 'string') {
        return ;
    }

    for(const yearEndResults of results) {
        console.log('year', yearEndResults.year);
        console.log('total',yearEndResults.totalAmount);
        console.log('total',yearEndResults.totalCont);
        console.log('check',yearEndResults.totalInterstedEar);
    }
}


const inverstmentData: InvestmentData = {
    intialiAmount: 5000,
    annaualCont: 5000,
    exceptedReturn: 0.08,
    duration: 2
}

const results = calculateInvestment(inverstmentData);

printResult(results)