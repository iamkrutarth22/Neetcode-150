// 15_BuySellStocks121.js

let input = [7,1,4,5,3,6,4]

let soln = (input) =>{
    lowest = input[0];
    
    profit = 0;

    for(let i = 1 ; i < input.length ; i++){
        
        if(input[i] - lowest  > profit){
            profit = input[i] -lowest
        }
        
        
        if(input[i] < lowest ){
            lowest = input[i];

        }
        

    }

    return profit
}

console.log(soln(input))