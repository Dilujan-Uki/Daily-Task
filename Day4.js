function generateRandom(){
     let num=Math.floor(Math.random()*100000+1);
     return num;
}
function isPrime(num){
    if(num==1){
        return "The Random Number "+num+" is not a prime number";
    }
    else if(num%2 && num%3 && num%5){
        return "The Random Number "+num+" is a prime number";
    }
    else if(num==2 || num==3 || num==5){
        return "The Random Number "+num+" is a prime number";
    }
    else{
        return "The Random Number "+num+" is not a prime number";
    }
}

function main(){
   let random=generateRandom();
   console.log(isPrime(random));
}
main();
