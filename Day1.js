function interestCalculator(amount,interestRate){
    let annualInterest=amount*interestRate/100*12;
    return annualInterest;
}

function main(){
    let amount=100;
    let interestRate=5;
    let interest=interestCalculator(amount,interestRate);
    console.log("The annual interest is "+interest+" Rs");
}
main();