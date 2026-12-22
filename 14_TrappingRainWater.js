// 14_TrappingRainWater.js leetcode 43


let input = [0,1,0,2,1,0,1,3,2,1,2,1]
[0,1,0,2,1,0,1,3,2,1,2,1]


const soln1 = (input) =>{
    const leftMax = [input[0]];
    const rightMax =[input[input.length-1]];

    let unit = 0
    for( let i= 1 ; i < input.length ; i++){
        if(input[i] > leftMax[leftMax.length-1]){
            leftMax.push(input[i])
        }else{
            leftMax.push(leftMax[leftMax.length-1])
        }
    }

    for( let i = input.length-2 ; i>=0 ; i--){
        if(input[i] >rightMax[0]){
            rightMax.unshift(input[i])
        }else{
            rightMax.unshift(rightMax[0])
        }
    }

    for(let i = 0 ; i < input.length ; i++){
        if(leftMax[i] >= rightMax[i]){
            unit = unit + (rightMax[i] - input[i]);
        }else{
            unit = unit + (leftMax[i] - input[i]);
        }
    }

    console.log(leftMax,rightMax)

    return unit
}

console.log(soln1(input))


const optimal=(input)=>{
    let left = 0;
    let right = input.length-1;

    let leftMax=input[0];
    let rightMax=input[right];

    let unit = 0;
    while( left < right ){

        if(input[left]<input[right]){

            if(input[left] > leftMax){
                leftMax = input[left]
            }
            unit += leftMax-input[left];
            left++;
        }
        else{

            if(input[right] > rightMax){
                rightMax = input[right];
            }
            unit += rightMax-input[right];
            right--;
        }
    }

    return unit;

}

console.log("optimal",optimal(input));