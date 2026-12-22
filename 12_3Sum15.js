let nums = [-1,0,1,2,-1,-4]
//sum of 3  elements should be zero

const twoPointerSoln=(nums)=>{
    nums.sort();
    let result =[];
    for(let i = 0 ; i < nums.length ; i++){
        if(i != 0 && nums[i-1] === nums[i])
            continue;

        let left = i+1;
        let right = nums.length-1

        while(left < right){

            if( (nums[left] + nums[i] + nums[right]) > 0){
                right --
                if(nums[right] === nums[right+1])
                    right--;
            }else if( (nums[left] + nums[i] + nums[right] )< 0){
                left++;
                if(nums[left] === nums[left-1]){
                    left++;
                }
            }else if((nums[left] + nums[i] + nums[right] ) === 0){
                result.push([nums[i],nums[left],nums[right]])
                left++;
                right--;
            }

        }
    }

    return result;
}


console.log(twoPointerSoln(nums));