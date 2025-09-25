function GenrateRandom(){
    let num=Math.floor(Math.random()*10000000000-1);
    return num;
}

function revNum(num){
    let revnum=0;
    while(num>0){
     revnum*=10   
     revnum+=num%10
     num=Math.floor(num/10);
     
    }
    
    return revnum;
}
function main(){
    let random=GenrateRandom();
    console.log("The random 10 Digti numbers are "+random);
    console.log("The reverse NUmbers are "+revNum(random));
}
main();
