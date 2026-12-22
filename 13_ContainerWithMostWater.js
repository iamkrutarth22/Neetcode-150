// 13_ContainerWithMostWater.js
//leetcode 11
let input =[1,8,6,2,5,4,8,3,7]

const twoPointerSoln = (input) => {
    let left = 0;
    let right = input.length-1;

    let area = 0
    let maxArea = 0
    while(left < right){
        if(input[left] >= input[right]){
            area = input[right]*(right-left)
            right--;
        }else {
            area = input[left]*(right-left)
            left++;
        }

        if(maxArea < area){
            console.log(input[left],input[right],right-left)
            maxArea = area
        }

    }
    return maxArea;
}


console.log(twoPointerSoln(input))