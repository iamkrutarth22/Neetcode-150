let numbers = [2,7,11,15]
let target = 9


//best aproach is a two pointer approach in which we are keeping a
// left pointer L at the start and right pointer R at the end of the
//array if the target is geater than sum , we increase left pointer
// if sum is greater then target then decrease right pointer
const optimal=(input,target)=>{
    
    let l = 0;
    let r = input.length-1;

    while(l<r){
        let sum = input[l] + input[r];
        if(sum === target){
            return [l,r];
        }
        else if( sum > target){
            console.log(sum,l,r)
            r--;
        }else{
            console.log(sum,l,r)
            l++;
        }

    }
    console.log(l,r)
    return [-1,-1]
}

console.log(optimal(numbers,target))