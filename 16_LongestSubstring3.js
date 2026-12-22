// 16_LongestSubstring3.js

let input ="abcabcbb" //output = 3

let soln = (s) =>{
    let set = new Set();
    let max = 0 
    for(let i= 0 ; i < s.length ; i++){
        let right = i+1;
        let length = 1;
        set.add(s[i]);
        
        while(right < s.length  && !set.has(s[right])){
            set.add(s[right])
            right++;
            length++;
        
        }
        
        while(s[i] != s[right]){
            i++;
        }

        if(length > max){
            console.log(set);
            max = length
        }

        if(right < s.length && set.has(s[right])){
            set.delete(right)
        }
    }

    return max;
}

console.log(soln(input));


const optimal = (input) => {
    let set = new Set()
    let max = 0

    if(input.length === 0 || input.length === 1)
        return 1;

    let left = 0 ;
    let right = 1;

    set.add(input[left])
    max = 1;
    while( right < input.length ){
        if(set.has(input[right])){
            while(input[left] != input[right]){
                set.delete(input[left])
                left++
            }
        }else {
            set.add(input[right])
            max = set.size > max ?set.size : max
        }
        right++;
    }

    return max
}

console.log("optimal ",optimal(input));

