function isPrime(num){
    if(num==1 ){
        return "Number "+num+ " is not  prime number";
    } 

    else if (num%2 && num%3 && num%5){
        return "Number"+num+ " is  Prime Number";
    }
    else if (num==2 || num==3 || num==5){
        return "Number"+num+ " is Prime Number";
    }
    else{
       return "Number "+num+ " is not  prime number";
    }
  
}
console.log(isPrime(12));