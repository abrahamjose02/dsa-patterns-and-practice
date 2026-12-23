var threeSum = function(nums) {
    let n = nums.length
    nums.sort((a,b)=>a-b)
    let sum = 0
    let result = []
    for(let k=0;k<n-2;k++){
        if(nums[k] > 0) break; //Logically after the sorting the fixed values should be always less than 0;negative value.
        if( k>0 && nums[k] === nums[k-1]) continue // duplicate fixed value checking with boundary.
        let left = k+1 //left pointer one step ahead of the fixed value.
        let right = n-1
        while(left < right){
            sum = nums[left] + nums[right] + nums[k]
            if(sum === 0){
                result.push([nums[left],nums[right],nums[k]])
                left++
                right--
                while(left < right && nums[left] === nums[left-1]){ 
                    left++     //boundary checking and also duplicate value checking
                }
                while(left < right && nums[right] === nums[right+1]){
                    right--   //boundary checking and also duplicate value checking
                }
            }
            else if(sum < 0){
                left++
            }
            else{
                right--
            }
        }
    }
    return result
};